import { connection } from "next/server";
import { readAccountByToken } from "../../../../auth/queries";
import { getSql } from "../../../../db";
import { appError } from "../../account";
import { ensureOrganizationTables } from "../../../../(main)/organization/queries";
import { showIdPattern } from "../access";

export async function POST(request: Request) {
  await connection();
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice("Bearer ".length).trim() : "";
  const account = await readAccountByToken(token);
  if (!account) return appError("Sign in required.", 401);
  const body = await readJson(request);
  const placeId = text(body.placeId);
  const showId = text(body.showId);
  const title = text(body.title).slice(0, 120);
  const performedOn = text(body.performedOn);
  if (!showIdPattern.test(placeId)) return appError("Choose an organization to save this setlist.", 400);
  if (!showIdPattern.test(showId)) return appError("That setlist is only on this iPad.", 400);
  if (!title) return appError("Enter a show name.", 400);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(performedOn)) return appError("Choose a performance date.", 400);
  await ensureOrganizationTables();
  const sql = getSql();
  const seats = await sql`
    select role
    from seats
    where account_id = ${account.id}
      and organization_id = ${placeId}
      and disabled_at is null
      and (invited_at is null or accepted_at is not null)
      and role in ('Owner', 'Music director')
    limit 1
  `;
  if (!seats[0]) return appError("This seat can't edit a setlist.", 403);
  const existing = await sql`
    select organization_id as "organizationId"
    from shows
    where id = ${showId}
    limit 1
  `;
  const owner = existing[0]?.organizationId ? String(existing[0].organizationId) : "";
  if (existing[0] && owner && owner !== placeId) return appError("That setlist belongs to another organization.", 403);
  if (existing[0]) {
    await sql`
      update shows
      set title = ${title}, performed_on = ${performedOn}::date, organization_id = ${placeId}
      where id = ${showId}
    `;
  } else {
    await sql`
      insert into shows (id, title, performed_on, organization_id)
      values (${showId}, ${title}, ${performedOn}::date, ${placeId})
    `;
  }
  return Response.json({ showId }, { headers: { "Cache-Control": "no-store" } });
}

function text(value: unknown) {
  return String(value ?? "").trim();
}

async function readJson(request: Request) {
  try {
    const body = await request.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
