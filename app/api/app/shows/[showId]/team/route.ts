import { connection } from "next/server";
import { getSql } from "../../../../../db";
import { appError, readAppAccount } from "../../../account";
import { seatInPlace, showIdPattern } from "../../access";
import { showVisible } from "../../../../../shows/queries";
import { teamForShow, teamFromSnapshot } from "../../../../../shows/team";

export async function GET(request: Request, context: { params: Promise<{ showId: string }> }) {
  await connection();
  const account = await readAppAccount(request);
  if (!account) return appError("Sign in required.", 401);
  const { showId } = await context.params;
  const placeId = new URL(request.url).searchParams.get("placeId") ?? "";
  if (!showIdPattern.test(showId) || !showIdPattern.test(placeId)) {
    return appError("Choose an organization to see this team.", 400);
  }
  const seat = await seatInPlace(account.id, placeId);
  if (!seat) return appError("This seat can't open that organization.", 403);
  const sql = getSql();
  const rows = await sql`
    select published_snapshot as snapshot,
      audience, audience_role as "audienceRole", audience_group_id as "audienceGroupId",
      audience_roles as "audienceRoles", audience_group_ids as "audienceGroupIds"
    from shows
    where id = ${showId}
      and organization_id = ${placeId}
    limit 1
  `;
  const show = rows[0];
  if (!show || !showVisible(show, seat)) return appError("That show isn't available for this seat.", 404);
  const team = teamFromSnapshot(show.snapshot) ?? (await teamForShow(showId, placeId));
  return Response.json(team, { headers: { "Cache-Control": "no-store" } });
}
