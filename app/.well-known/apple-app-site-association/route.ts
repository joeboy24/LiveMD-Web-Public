export function GET() {
  return Response.json(
    {
      webcredentials: {
        apps: ["NV5799F3T4.com.livemdstage.app"],
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
