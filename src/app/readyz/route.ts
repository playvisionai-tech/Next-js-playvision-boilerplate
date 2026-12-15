// Readiness for Relay and any container platform: answers without sign-in or a locale redirect
// (exact-path early return at the top of `proxy()` in src/proxy.ts). Liveness only: the migrator
// job and Postgres' healthcheck already order the database before this server starts.
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok' });
}
