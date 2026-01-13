# Backend (Node + Express + PostgreSQL + JWT)

## Setup
1. Copy `.env` and set DB credentials and JWT secret.
2. Install dependencies:
   ```
   npm install
   ```
3. Run migrations / create tables with `schema.sql` in project root.
4. Start server:
   ```
   npm run dev
   ```

## API mapping (for your frontend)
- POST `/api/auth/register` {name,email,password,role}
- POST `/api/auth/login` {email,password} -> returns token
- GET `/api/admin/dashboard` (auth header Bearer token)
- POST `/api/student/add` {name,email,className,rollNo}
- GET `/api/student/all`
- POST `/api/exam/add` {title,date}
- GET `/api/exam/all`
- POST `/api/result/add` {studentId,examId,marks}
- GET `/api/result/student/:id`
- POST `/api/upload/profile` form-data key `image` -> returns {url}

## Notes
- Frontend should send Authorization header: `Bearer <token>` for protected routes.
- Uploaded files are served at `/uploads/<filename>`.
- Adjust `FRONTEND_ORIGIN` in `.env` if frontend runs elsewhere.
