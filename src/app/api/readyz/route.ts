// Readiness for Relay and any container platform. Under /api because the proxy's matcher
// (src/proxy.ts) skips it, so it answers without sign-in or a locale redirect. Liveness only: the
// migrator job and Postgres' healthcheck already order the database before this server starts.
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok' });
}
