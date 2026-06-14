# Trackify – Database Schema (MongoDB)

## Collection: `users`

| Field             | Type     | Notes                                                                 |
|-------------------|----------|-----------------------------------------------------------------------|
| `_id`             | ObjectId | Primary key                                                           |
| `name`            | String   | Full name                                                             |
| `email`           | String   | Unique, lowercase                                                     |
| `password`        | String   | Hashed with bcrypt, `select:false`                                    |
| `role`            | String   | `Student \| Teacher \| Professor \| Home Manager \| Employee \| Business Owner \| Other` |
| `avatar`          | String   | URL to profile image                                                  |
| `theme`           | String   | `dark \| light \| eye`                                                |
| `preferences`     | Object   | `{ emailNotifications, pushNotifications, deadlineReminders, teamMentions, weeklyDigest }` |
| `twoFactorEnabled`| Boolean  | 2FA flag                                                              |
| `createdAt`       | Date     | Auto-generated                                                        |
| `updatedAt`       | Date     | Auto-generated                                                        |

---

## Collection: `tasks`

| Field         | Type       | Notes                                                              |
|---------------|------------|---------------------------------------------------------------------|
| `_id`         | ObjectId   | Primary key                                                          |
| `title`       | String     | Required                                                             |
| `description` | String     | Optional                                                             |
| `category`    | String     | e.g. Work, Personal, Learning, Health, Research, DevOps, UX, Finance |
| `priority`    | String     | `low \| medium \| high \| critical`                                  |
| `status`      | String     | `pending \| in-progress \| completed \| cancelled`                   |
| `dueDate`     | Date       | Optional                                                             |
| `tags`        | [String]   | Free-form tags                                                       |
| `subtasks`    | [Object]   | `{ title: String, done: Boolean }`                                   |
| `recurring`   | Boolean    | Whether task repeats                                                 |
| `recurrence`  | String     | `daily \| weekly \| monthly \| null`                                 |
| `owner`       | ObjectId → `users` | Task creator                                                 |
| `assignees`   | [ObjectId → `users`] | For team collaboration                                    |
| `dependsOn`   | [ObjectId → `tasks`] | Task dependencies                                          |
| `attachments` | [Object]   | `{ name: String, url: String }`                                      |
| `createdAt`   | Date       | Auto-generated                                                       |
| `updatedAt`   | Date       | Auto-generated                                                       |

**Indexes:** `{ owner: 1, status: 1 }`, `{ owner: 1, dueDate: 1 }`

---

## Collection: `notifications`

| Field         | Type       | Notes                                              |
|---------------|------------|------------------------------------------------------|
| `_id`         | ObjectId   | Primary key                                          |
| `user`        | ObjectId → `users` | Notification recipient                       |
| `type`        | String     | `deadline \| mention \| completed \| assigned`       |
| `title`       | String     | Display title                                        |
| `body`        | String     | Extra detail                                         |
| `read`        | Boolean    | Read state                                           |
| `relatedTask` | ObjectId → `tasks` | Optional link                                |
| `createdAt`   | Date       | Auto-generated                                       |

---

## Relationships
- A `User` has many `Tasks` (via `owner`).
- A `Task` may have many `assignees` (Users) for team collaboration.
- A `Task` may `dependsOn` other `Tasks`.
- A `User` has many `Notifications`.
