# Relay test environments

> **Where things live.** The file format and Start's rules: [Relay v2 interfaces](https://github.com/playvisionai-tech/relay/blob/main/docs/relay-v2/interfaces.md). The procedure, who owns what,
> private URLs (IAP), secrets and cloud-resource grants: the company Skill [Onboard Repository on Relay](https://playvisionai.atlassian.net/wiki/pages/viewpage.action?pageId=251658244).
> This page: only what this repository's Relay files do and what its owner still decides.

- **What ships:** `compose.relay.yaml` runs Postgres, then the Dockerfile's `migrator` job, then
  the `runner` image; `.relay/environment.yaml` exposes it as one public label.
  `NEXT_PUBLIC_APP_URL` is built from the environment's own URL.
- **Ready path:** `/api/readyz` (`src/app/api/readyz/route.ts`) answers without sign-in or a
  locale redirect, because the matcher in `src/proxy.ts` skips `/api`. Keep it skipped.
- **Seeds:** none today. `/update` keeps the database and runs every job again, so any seed you
  add must be safe to re-run.
- **Owner markers:** `grep -rn "RELAY-OWNER" .relay compose.relay.yaml docs/relay.md`.

## Before the first Start

1. Rename the label `web`, together with `RELAY_PUBLIC_URL_WEB`.
2. Sign-in: this template uses Clerk. Set the build arg `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` to
   your Clerk instance (the Dockerfile default is a dev instance baked into the template), and
   create the named secret `CLERK_SECRET_KEY` (the Skill's step 4). Your Clerk instance must
   accept the environment's hostname.
3. Optional, a company-only URL on top of Clerk: the Skill's [Private URLs with IAP](https://playvisionai.atlassian.net/wiki/spaces/PH/pages/251658244/Onboard+Repository+on+Relay#Private-URLs-with-IAP).
4. If the app uses a bucket or other cloud resource: the Skill's [step 4b](https://playvisionai.atlassian.net/wiki/spaces/PH/pages/251658244/Onboard+Repository+on+Relay#Step-4b.-Cloud-resources-(buckets-and-others):-the-owner's-grant).
5. Then run the Skill.
