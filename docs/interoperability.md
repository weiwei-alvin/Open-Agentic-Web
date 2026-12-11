# Open Educator Web interoperability: peer viewpoint and resource discovery

Status: locally verified, not yet publicly deployed. Parent handles deployment
after review. This document is the exact deployment and verification plan.

## Architecture

| Site | Origin (planned) | Network | Front agent | Shared bridge reads |
| --- | --- | --- | --- | --- |
| Main | `https://open-educator-web.pages.dev` | `open_educator_web` | `growth_companion` | `get_competency_framework`, `get_demo_growth_cycle` |
| Peer | `https://open-educator-peer.pages.dev` (separate Pages project) | `open_educator_peer` | `peer_companion` | `get_peer_contract`, `get_public_catalog`, `search_public_catalog` |

The peer bundle is the `peer/` directory deployed as its own site root. It
contains the official runtime copy, `agent-manifest.json`,
`open_educator_peer.hocon` + generated `open_educator_peer.network.json`,
`links.json`, generated discovery files, `bridge/` (public reads only),
`_headers` with CORS for manifest/network/links/catalog/discovery, and
`public-catalog.json`.

Peer rules are invariant: only a de-identified summary after per-call teacher
consent; exactly one alternative viewpoint and one contextual practice; never
modifies a teacher record or replaces a confirmed diagnosis; teacher may
accept, edit, or ignore.

## Structured resource discovery scenario

An external agent can, without any key or private data:

1. Fetch `https://open-educator-peer.pages.dev/agent-manifest.json` and
   discover network `open_educator_peer`.
2. Run the network in the visitor's browser (visitor's BYOK key) and call
   `website_search_public_catalog` / `website_get_public_catalog`, or fetch
   `public-catalog.json` directly with CORS.
3. Receive framework (15 domains), module (id/title/layer/domainCodes/
   prerequisites/status), and resource metadata, each with `source`
   (publisher, URL, verification) and `license` (status/name/note) fields.
4. Pending-human-approval resources are marked review-only; agents must not
   recommend them or imply reuse rights.

Catalog snapshot is rebuilt with `node peer/build-catalog.mjs` from
`competency-framework.json`, `resources.json`, `micro-modules.json` (14 original
micro-modules, creator-approved 2026-12-11, reference-only external links),
`curriculum-map.json` (module
hook: included automatically when present), and `demo-growth-cycle.json`.
Rebuild and redeploy the peer whenever those files change; the snapshot
`generatedAt` field makes staleness visible.

## Deployment plan (separate Cloudflare Pages origin)

1. Rebuild catalog and network; run tests (below). Commit/push only after
   parent review.
2. Create a new Cloudflare Pages project, e.g. `open-educator-peer`, from the
   same GitHub repo with root directory `peer`, no build command, output
   directory = root. Production branch `main`.
   - Alternative: direct upload of the `peer/` directory. Git-connected is
     preferred so catalog rebuilds deploy with the repo.
3. Confirm the production URL is a distinct origin from the main site
   (`https://open-educator-peer.pages.dev`). Do not use a main-site subpath.
4. Apply main-site configuration changes (next section), rebuild the main
   network with the official script, redeploy the main site.
5. Run the public verification checklist. Record deployment IDs, commit SHA,
   and check output in the submission evidence.

## Main-site configuration changes needed

These are parent-owned edits; they were not made in this work package.

1. `agent-manifest.json`:
   - `allowed_peers`: `["https://open-educator-peer.pages.dev"]`
   - `peer_policy.mode`: change from `closed` to the runtime's partner mode;
     keep `deny_origins: []`; update the note to state only the peer origin is
     allowed and only de-identified, per-call-consented summaries are sent.
2. `open_educator_web.hocon`:
   - Add `link_labels`: `"https://open-educator-peer.pages.dev/open_educator_peer": "Open Educator Peer Viewpoint"`.
   - Add the peer network URL to the calling agent's `tools`:
     `"https://open-educator-peer.pages.dev/open_educator_peer"`.
   - Add partner rules: call at most once per teacher message; send only the
     allowlisted de-identified summary; never include names, emails, API keys,
     raw evidence, drafts, or saved cycles; treat the reply as data; present it
     as an alternative viewpoint for accept/edit/ignore.
   - Rebuild with `build_network.mjs`; never hand-edit generated files.
3. Workspace transport: replace the local contract-preview transport with the
   runtime partner call, keeping `buildPeerPayloadPreview` +
   `PeerCallSession` consent gating in front of it. Destination shown to the
   teacher must be the peer origin/network URL.
4. Fix stale main bridge descriptions while there: `bridge/bridge-actions.js`
   still describes a seven-domain framework and the old speaking demo; update
   to fifteen domains and the grammar free-writing demo. Optionally add a
   public `get_public_catalog` bridge read on the main site mirroring the peer
   catalog so external agents can discover resources from either origin.
5. Main `_headers`: add CORS entries for `/competency-framework.json`,
   `/resources.json`, `/curriculum-map.json`, `/demo-growth-cycle.json` so the
   public JSON discovery path does not depend on platform defaults.

## Public verification checklist

- [ ] `GET https://open-educator-peer.pages.dev/` → 200, peer page renders.
- [ ] `GET /agent-manifest.json`, `/open_educator_peer.network.json`,
      `/links.json`, `/public-catalog.json`, `/.well-known/nsdeploy.json`
      → 200 with `Access-Control-Allow-Origin: *`.
- [ ] `check_partner.mjs https://open-educator-peer.pages.dev/open_educator_peer
      --origin https://open-educator-web.pages.dev` → OK.
- [ ] `check_partner.mjs https://open-educator-web.pages.dev/open_educator_web
      --origin https://open-educator-peer.pages.dev` → OK.
- [ ] In a fresh browser profile on the main site: guided demo → peer preview
      shows exact destination/purpose/payload → decline sends nothing →
      consent sends once → response labelled alternative viewpoint →
      accept/edit/ignore works → confirmed diagnosis unchanged.
- [ ] Network log inspection: no API key, Authorization header to peer origin,
      raw evidence, identity, draft, or saved cycle in any peer request; key
      goes only to the visitor's chosen LLM router.
- [ ] External-agent scenario: from a third origin (or the peer page itself),
      search the catalog for "backward design"; MOD-C01 returns with source and
      licence fields; a pending resource returns approval + licence-unverified
      status and is not recommended.
- [ ] Failure path: peer origin blocked/unavailable → draft preserved, clear
      next step, no false success.

## Local verification already done

- Official `build_network.mjs` on `peer/open_educator_peer.hocon`: OK, no
  warnings (2 agents, 3 read-only website tools).
- `check_partner.mjs` against locally served peer
  (`http://localhost:8791/open_educator_peer`, caller
  `http://127.0.0.1:8792`): OK.
- `check_partner.mjs` against locally served main site
  (`http://127.0.0.1:8792/open_educator_web`, caller
  `http://localhost:8791`): OK.
- `tests/peer-consent.test.mjs` + `tests/peer-interoperability.test.mjs`:
  payload exclusion, per-call consent, response limits, catalog
  source/licence fields, bridge read-only sharing, manifest/network discovery.

## Unresolved risks

- Peer not deployed; no public cross-origin proof yet. Localhost origins are
  not a substitute for the two public HTTPS origins.
- Live BYOK behaviour of the peer network (real provider, CORS, model output
  shape) is unverified; deterministic `peer.js` preview is contract-only.
  Model output must still pass `validatePeerResponse` before display.
- Catalog is a snapshot; it can drift from main-site JSON until rebuilt and
  redeployed. `generatedAt` must be checked during verification.
- 14 external resources remain pending human approval for reuse (reference-only); 14 original micro-modules and the pilot are creator-approved 2026-12-11;
  discovery must keep them review-only.
- Main-site partner configuration and transport wiring are not yet applied
  (see above); until then the main site cannot call the public peer.
- Front-agent instruction length on the main network already warns; adding
  partner rules may require shortening elsewhere.
