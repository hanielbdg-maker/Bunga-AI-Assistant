# Security Specification: Astra AI Executive Assistant

## 1. Data Invariants
- **Identity Integrity**: All data created or updated must belong to the authenticated user (`request.auth.uid == data.userId`).
- **Relational Integrity**: If an expense is linked to an itinerary, the itinerary must exist and belong to the same user.
- **State Integrity**: Terminal states (e.g., itinerary status 'completed', expense status 'reimbursed') lock certain fields from further modification by the user.
- **Immutable Timestamps**: `createdAt` remains unchanged after creation.
- **Server Timestamps**: `createdAt` and `updatedAt` must match `request.time`.

## 2. The "Dirty Dozen" Payloads (Denial Expected)

1. **Identity Spoofing**: Create an itinerary with a `userId` belonging to another user.
2. **Shadow Field Injection**: Update an itinerary with an additional `isAdmin: true` field.
3. **ID Poisoning**: Create a document using a 2KB string as the document ID.
4. **PII Breach**: Read `/users/{anotherUserId}` where `anotherUserId != request.auth.uid`.
5. **Type Poisoning**: Update an expense's `amount` field with a string "FREE".
6. **Time Spoofing**: Create a record with a `createdAt` timestamp from 2020.
7. **Enum Violation**: Set an itinerary status to "deleted" (not in allowed list).
8. **Size Attack**: Post a chat message content string over 50,000 characters.
9. **Relational Ghosting**: Create an expense with an `itineraryId` that does not exist.
10. **Terminal Bypass**: Try to update a "completed" itinerary's `startDate`.
11. **Privilege Escalation**: Try to update a `UserProfile`'s `email` field after verification.
12. **Blanket Query**: Request `getDocs(collection(db, 'itineraries'))` without a `where` clause filtering by `userId`.

## 3. Test Scenarios (firestore.rules)
All scenarios below must return `PERMISSION_DENIED`.

- [ ] `create` /users/wrong_uid
- [ ] `get` /users/someone_else_uid
- [ ] `create` /itineraries with `userId != auth.uid`
- [ ] `update` /itineraries changing `userId`
- [ ] `update` /itineraries adding `unknown_field`
- [ ] `create` /expenses with invalid `category` enum
- [ ] `create` /chats/any/messages with content size > 10000
- [ ] `list` /itineraries without `userId` filter
