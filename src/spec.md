# Specification

## Summary
**Goal:** Switch the app from phone-number lookup to vehicle registration lookup, integrate the new vehicle registration API endpoint (with direct fetch + backend-proxy fallback), and apply a dark hacker-style default theme.

**Planned changes:**
- Update the frontend lookup request to call `https://vehicle-number-info.snipy-owner.workers.dev/?reg=<url-encoded user input>` directly first, then fall back to the existing backend proxy path if direct fetch fails.
- Update the backend proxy to request `https://vehicle-number-info.snipy-owner.workers.dev/?reg=<url-encoded value>` instead of the prior phone lookup endpoint.
- Replace all user-facing “phone number lookup” copy and input semantics with “vehicle registration lookup” wording and examples (English only).
- Apply a dark “hacker feel” UI theme across pages/components and make dark mode the default on load.
- Add and reference a new static hero illustration (stored under `frontend/public/assets/generated/`) matching the dark hacker + vehicle registration concept.

**User-visible outcome:** Users can enter a vehicle registration/plate number (e.g., “MH12AB1234”) to fetch and view results (JSON shown as structured data; non-JSON shown as text) in a dark, hacker-themed interface with a new matching hero image.
