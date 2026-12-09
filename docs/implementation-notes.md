# Implementation notes

## State model

The web application stores one connection object and one obligation object.

- Connection: ID, display name, host, guest, created date, and Established/Revoked state.
- Obligation: purpose, transaction type, selected resource, submission flag, consent status, decision, and mock token.

The application stores this model in `localStorage` so that switching between Host and Guest, or refreshing the browser, does not lose the demo progress.

## State transitions

```text
Established
   |
   | Host selects a resource and submits
   v
Consent Pending
   |
   | Guest saves Approve or Reject
   +--------------------+
   v                    v
Approved             Rejected

At any time:
Established / Pending / Approved / Rejected
   |
   | Confirm revoke
   v
Revoked (all connection actions disabled)
```

Submitting a new resource starts a fresh consent review and returns the consent status to Pending. After submission, either the Host or Guest view can record an Approve or Reject decision; the shared status is visible from both perspectives.

## Security and privacy interpretation

The assignment describes lockers as owner-controlled data containers, connections as logical links, and consent as a permission attached to an owner locker and receiver connection. This frontend models those concepts with mock metadata only. The token is displayed as a reference identifier; no real record, file contents, or sensitive data is exposed.

A real implementation would need server-side authorization and token lifecycle enforcement. Client-side disabled buttons are only a UI demonstration and are not a security boundary.
