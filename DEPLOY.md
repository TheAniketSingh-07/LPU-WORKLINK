# Deploying LPU WorkLink (Atlas + Render + Vercel)

| Part | Service | Why |
|---|---|---|
| Database | MongoDB Atlas | already in use |
| Backend API | Render (Web Service) | needs a long-running server for the live updates (Vercel functions cannot hold them) |
| Website | Vercel | static React build, free, fast |

## 1. Production database
Use a NEW database name so demo users never reach production, e.g. `.../lpu-worklink-prod?...`.
Never run `npm run seed` against it. Create your admin (PowerShell, from the backend folder):
```
$env:MONGO_URI="mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/lpu-worklink-prod?retryWrites=true&w=majority"
npm run admin -- "Your Name" you@lpu.in YourStrongPassword1
```
Atlas > Network Access > Add IP Address > Allow access from anywhere (0.0.0.0/0).

## 2. GitHub
```
git init            (skip if already a repo)
git add .
git commit -m "LPU WorkLink"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/lpu-worklink.git
git push -u origin main
```
Check on github.com that there is NO `.env` file in the repo.

## 3. Render (API)
New + > Web Service > pick the repo. Name: lpu-worklink-api. Region: Singapore. Root Directory: `backend`.
Build Command: `npm install`. Start Command: `npm start`. Instance type: Free (sleeps after 15 min idle) or Starter $7/month (always on).
Environment variables:
- `MONGO_URI` = the production string from step 1
- `JWT_SECRET` = long random text: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
- `CLIENT_URL` = `http://localhost:5173` for now (changed in step 5)
Deploy, then open `https://YOUR-API.onrender.com/api/health` -> `{"ok":true}`.

## 4. Vercel (website)
Add New > Project > import the repo. Root Directory: `frontend`. Framework: Vite.
Environment variable: `VITE_API` = `https://YOUR-API.onrender.com/api` (must end with /api).
Deploy. You get `https://YOUR-SITE.vercel.app`.

## 5. Connect them
Render > your service > Environment > `CLIENT_URL` = `https://YOUR-SITE.vercel.app` (no trailing slash). Save (it redeploys).
More than one site address? Separate them with commas.

## 6. First-time setup in the live site
Log in as admin > Departments (add) > Users > Add Supervisor > share the site link.
Employers register, then the admin authorises them (Users > View > Authorize).

## 7. Updating later
`git add . && git commit -m "change" && git push` redeploys both automatically.
Changing `VITE_API` needs a Vercel redeploy (it is baked in at build time).
