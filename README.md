# Student Registration System

A beginner-friendly full-stack project using HTML5, CSS3, JavaScript (DOM + Fetch API), Node.js, Express and MongoDB Atlas.

## 1. Requirements
- Node.js installed
- A MongoDB Atlas cluster and database user

## 2. Install
Open a terminal in this folder and run:

```bash
npm install
```

## 3. Configure MongoDB
1. Copy `.env.example` and name the copy `.env`.
2. In MongoDB Atlas, open **Connect → Drivers** and copy the connection URI.
3. Put the URI in `MONGO_URI` in `.env`.
4. Replace the username, password and cluster host with the actual values. Do not keep angle brackets or placeholder text.
5. If the password contains special characters, URL-encode the password portion only.
6. In Atlas **Network Access**, allow your current IP address for local testing.

Example `.env` shape (not a working credential):

```env
PORT=3000
MONGO_URI=mongodb+srv://DB_USERNAME:DB_PASSWORD@YOUR_CLUSTER_HOST/studentDB?retryWrites=true&w=majority
```

Never upload `.env` to GitHub or share your database password.

## 4. Run locally

```bash
npm start
```

Open http://localhost:3000

## 5. API
- `GET /api/health` - health check
- `GET /api/students` - list students
- `POST /api/students` - register a student
- `DELETE /api/students/:id` - delete a student

## 6. Deploy
Push this project to a GitHub repository (do not include `.env`). Create a Render **Web Service** connected to that repository.
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variable `MONGO_URI` in Render using the real Atlas URI.
- Optionally add `PORT` only if the host requires it; Render supplies `PORT` automatically.
- In Atlas Network Access, configure access for the deployed service. For a beginner demo, a broad IP rule may work but reduces security; prefer restricting access where possible.

After deployment, Render provides the public URL. Test `/api/health` and the home page.
