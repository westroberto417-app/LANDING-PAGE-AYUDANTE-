# Security Specification — Ayudante del Predicador

## 1. Data Invariants
- **PII Isolation**: Every `accessRequests/{requestId}` document stores contact PII (`name`, `email`, optional `whatsapp`, `church`, `notes`). Read (`get`, `list`), `update`, and `delete` operations are restricted strictly to verified admins (`isAdmin()` requiring `request.auth.token.email_verified == true`).
- **Public Lead Creation Integrity**: Public visitors may create a document under `/accessRequests/{requestId}` ONLY with valid schema fields, strict size caps, `status == 'pendiente'`, empty/absent `adminNotes`, valid `role` enum, valid `email` pattern, and `request.time` server timestamps.
- **Immutability & Temporal Integrity**: `createdAt` is immutable on update and must equal `request.time` on creation; `updatedAt` must equal `request.time` on both create and update.
- **No Shadow Fields**: Strict `keys().hasAll(...) && keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `get` or `list` on `/accessRequests`.
2. Signed-in non-admin user attempting `get` or `list` on `/accessRequests`.
3. Spoofed admin email where `request.auth.token.email_verified == false`.
4. Public `create` on `/accessRequests` setting `status: "aprobado"` instead of `"pendiente"`.
5. Public `create` on `/accessRequests` injecting a shadow field `isAdmin: true`.
6. Public `create` on `/accessRequests` pre-filling `adminNotes: "Autorizado"`.
7. Public `create` on `/accessRequests` with client-forged `createdAt` != `request.time`.
8. Public `create` on `/accessRequests` with an invalid email string `"not-an-email"`.
9. Public `create` on `/accessRequests` with oversized `notes` (> 600 chars) or oversized `requestId` (> 128 chars or invalid characters).
10. Non-admin `update` or `delete` on any `/accessRequests/{requestId}` document.
11. Admin `update` attempting to mutate `createdAt` or omit `updatedAt == request.time`.
12. Non-admin `create` or `read` on `/admins/{adminId}`.
