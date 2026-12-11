# Open Educator Peer Viewpoint skeleton

This directory is an isolated static mini-site skeleton for Issue #7. It is not deployed and does not yet provide public cross-origin or agent-network verification.

## Contract

- Request schema: `peer-viewpoint-request.v1`
- Input is an allowlisted, de-identified summary created by `../peer-consent.js`.
- Output kind is always `alternative-viewpoint`.
- Output contains one alternative viewpoint and one practice with title, description, and context.
- The peer cannot modify a teacher record or replace a confirmed diagnosis.

## Parent integration points

1. Wire the main workspace to `buildPeerPayloadPreview` and show `destination`, `purpose`, and exact `previewText` before consent.
2. Create a new `PeerCallSession` for each attempted call and call `grantConsent()` only after the teacher confirms that exact preview.
3. Supply the transport function to `session.execute(send, { draft })`; the transport must send only `preview.payload`.
4. Host this peer on a separate HTTPS origin and add the required public agent manifest/network/runtime and CORS behavior.
5. Verify the deployed cross-origin call, including that no API key, raw evidence, identity, draft, or saved cycle leaves the main site.
6. Present the validated response for teacher accept/edit/ignore using `applyPeerDecision`.

## Remaining gaps

- No deployment or public URL.
- No agent manifest, network definition, runtime mount, or bridge integration in this skeleton.
- The deterministic viewpoint generator is a contract skeleton, not a live peer agent.
- Main-site UI and transport wiring remain with the parent integration work.
