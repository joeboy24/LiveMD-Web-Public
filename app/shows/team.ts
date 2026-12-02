import { getSql } from "../db";

export type ShowSeat = { id: string; name: string; role: string };
export type ShowTeam = { open: boolean; seats: ShowSeat[] };

export function teamFromSnapshot(value: unknown): ShowTeam | null {
  const record = typeof value === "string" ? parseJson(value) : value;
  if (!record || typeof record !== "object" || !("team" in record)) return null;
  const team = (record as { team?: unknown }).team;
  if (!team || typeof team !== "object") return null;
  const open = Boolean((team as { open?: unknown }).open);
  if (open) return { open: true, seats: [] };
  const seats = Array.isArray((team as { seats?: unknown }).seats)
    ? (team as { seats: unknown[] }).seats.flatMap(cleanSeat)
    : [];
  return { open: false, seats };
}

export async function teamForShow(showId: string, organizationId: string): Promise<ShowTeam> {
  const sql = getSql();
  const rows = await sql`
    select audience, audience_role as "audienceRole", audience_group_id as "audienceGroupId",
      audience_roles as "audienceRoles", audience_group_ids as "audienceGroupIds"
    from shows
    where id = ${showId}
      and organization_id = ${organizationId}
    limit 1
  `;
  const show = rows[0];
  if (!show) return { open: true, seats: [] };
  const roles = textList(show.audienceRoles);
  const groups = textList(show.audienceGroupIds);
  if (roles.length === 0 && show.audience === "role" && show.audienceRole) roles.push(String(show.audienceRole));
  if (groups.length === 0 && show.audience === "group" && show.audienceGroupId) groups.push(String(show.audienceGroupId));
  if (roles.length === 0 && groups.length === 0) return { open: true, seats: [] };
  await sql`alter table seats add column if not exists part text`;
  const seats = await sql`
    select id, name, role, part
    from seats
    where organization_id = ${organizationId}
      and disabled_at is null
      and (invited_at is null or accepted_at is not null)
    order by lower(name), role
  `;
  const links = await sql`
    select seat_id as "seatId", group_id as "groupId"
    from group_seats
    where seat_id in (
      select id from seats
      where organization_id = ${organizationId}
        and disabled_at is null
        and (invited_at is null or accepted_at is not null)
    )
  `;
  const groupsBySeat = new Map<string, string[]>();
  for (const link of links) {
    const seatId = String(link.seatId);
    const current = groupsBySeat.get(seatId) ?? [];
    current.push(String(link.groupId));
    groupsBySeat.set(seatId, current);
  }
  const listed = seats.flatMap((item) => {
    const permission = String(item.role ?? "");
    const part = String(item.part ?? "").trim();
    const membership = groupsBySeat.get(String(item.id)) ?? [];
    if (!roles.includes(permission) && !groups.some((id) => membership.includes(id))) return [];
    return [{ id: String(item.id), name: String(item.name ?? "").trim(), role: part || permission }];
  });
  return { open: false, seats: listed };
}

function cleanSeat(value: unknown): ShowSeat[] {
  if (!value || typeof value !== "object") return [];
  const seat = value as { id?: unknown; name?: unknown; role?: unknown };
  const id = String(seat.id ?? "");
  if (!id) return [];
  return [{ id, name: String(seat.name ?? "").trim(), role: String(seat.role ?? "") }];
}

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return null;
  }
}

function textList(value: unknown) {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;
      if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
    } catch {
      return [];
    }
  }
  return [];
}
