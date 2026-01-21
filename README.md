# Collab Board

A frontend for community and collaboration features.

## Overview

Boards, threads, and presence. Works with the existing backend.

## Structure

- `src/api` – HTTP calls
- `src/services` – business logic
- `src/components` – UI
- `src/hooks` – shared hooks

## Scripts

- `npm run dev`
- `npm run build`

## Environment

Set `VITE_API_BASE` when needed. Some endpoints use a different base; refer to `api/client.ts`.

## Notes

The `DiscussionPanel` and `CommentThread` both render replies; the split exists for historical reasons. `useCollaboration` is used in several places—behavior may vary by feature flag.
