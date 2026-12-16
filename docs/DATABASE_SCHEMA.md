# Database schema

## users
- `_id`: ObjectId, primary identifier
- `name`: string, required
- `email`: string, required, unique, normalized lowercase
- `password`: bcrypt hash, required, excluded from normal queries
- `createdAt`, `updatedAt`: timestamps

## tasks
- `_id`: ObjectId
- `user`: ObjectId reference to users, required and indexed
- `title`: string, required, max 120
- `description`: string, max 2000
- `category`: string
- `priority`: Low | Medium | High
- `status`: Todo | In Progress | Completed
- `dueDate`: date or null
- `steps`: string array
- `createdAt`, `updatedAt`: timestamps

Relationship: one user owns many tasks. Task endpoints always filter by `user` from the verified JWT.
