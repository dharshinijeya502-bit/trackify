# Trackify – API Reference

Base URL: `http://localhost:5000/api`

All protected routes require header: `Authorization: Bearer <JWT_TOKEN>`

## Auth

| Method | Endpoint         | Auth | Body                                      | Description              |
|--------|------------------|------|-------------------------------------------|---------------------------|
| POST   | `/auth/register` | No   | `{ name, email, password, role }`         | Create a new account      |
| POST   | `/auth/login`    | No   | `{ email, password }`                     | Login, returns JWT        |
| GET    | `/auth/me`       | Yes  | —                                          | Get current user profile  |
| PUT    | `/auth/me`       | Yes  | `{ name?, email?, role?, theme?, ... }`   | Update profile            |
| PUT    | `/auth/password` | Yes  | `{ currentPassword, newPassword }`        | Change password           |

## Tasks

| Method | Endpoint                    | Auth | Body / Query                                  | Description                  |
|--------|-----------------------------|------|------------------------------------------------|--------------------------------|
| GET    | `/tasks`                    | Yes  | `?status=&priority=&category=&search=`         | List user's tasks (filterable) |
| GET    | `/tasks/:id`                | Yes  | —                                                | Get single task                |
| POST   | `/tasks`                    | Yes  | `{ title, description, category, priority, status, dueDate, tags, subtasks, recurring }` | Create task |
| PUT    | `/tasks/:id`                | Yes  | Any updatable fields                            | Update task                    |
| DELETE | `/tasks/:id`                | Yes  | —                                                | Delete task                    |
| GET    | `/tasks/analytics/summary`  | Yes  | —                                                | Aggregated stats for dashboard |

### Task object shape
```json
{
  "_id": "...",
  "title": "Q4 Report Draft",
  "description": "Quarterly business report",
  "category": "Work",
  "priority": "high",
  "status": "in-progress",
  "dueDate": "2025-06-15T00:00:00.000Z",
  "tags": ["report"],
  "subtasks": [{ "title": "Gather data", "done": true }],
  "recurring": false,
  "owner": "USER_ID",
  "createdAt": "...",
  "updatedAt": "..."
}
```

## Notifications

| Method | Endpoint                  | Auth | Description                  |
|--------|---------------------------|------|--------------------------------|
| GET    | `/notifications`          | Yes  | List notifications (latest 50) |
| PUT    | `/notifications/:id/read` | Yes  | Mark one as read                |
| PUT    | `/notifications/read-all` | Yes  | Mark all as read                |
| DELETE | `/notifications/:id`      | Yes  | Delete a notification           |

## Health

| Method | Endpoint      | Auth | Description       |
|--------|---------------|------|---------------------|
| GET    | `/health`     | No   | API health check    |

---

## Example: Register + create task (curl)

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@trackify.app","password":"password123","role":"Employee"}'

# Use the returned token
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Write proposal","priority":"high","status":"pending","dueDate":"2025-07-01"}'
```
