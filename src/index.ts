import express, { Request, Response } from "express";
import { getUserData, getRepos, getContributions, getLanguages } from "./github";
import { generateCard } from "./generate";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req: Request, res: Response) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GitWrapped 🎁</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0d1117;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .container {
      text-align: center;
      padding: 2rem;
    }
    h1 { color: #e6edf3; font-size: 3rem; margin-bottom: 0.5rem; }
    p { color: #8b949e; margin-bottom: 2rem; font-size: 1.1rem; }
    .input-group { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
    input {
      background: #21262d;
      border: 1px solid #30363d;
      color: #e6edf3;
      padding: 12px 20px;
      border-radius: 10px;
      font-size: 1rem;
      width: 300px;
      outline: none;
    }
    input:focus { border-color: #58a6ff; }
    button {
      background: linear-gradient(90deg, #58a6ff, #a371f7);
      color: white;
      border: none;
      padding: 12px 28px;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
    }
    button:hover { opacity: 0.9; }
    .loading { color: #8b949e; margin-top: 1rem; display: none; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎁 GitWrapped</h1>
    <p>Your GitHub year in review — like Spotify Wrapped, but for code.</p>
    <div class="input-group">
      <input type="text" id="username" placeholder="Enter GitHub username..." />
      <button onclick="generate()">Generate 🚀</button>
    </div>
    <div class="loading" id="loading">⏳ Generating your wrapped...</div>
  </div>
  <script>
    async function generate() {
      const username = document.getElementById('username').value.trim();
      if (!username) return;
      document.getElementById('loading').style.display = 'block';
      window.location.href = '/wrapped/' + username;
    }
    document.getElementById('username').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') generate();
    });
  </script>
</body>
</html>`);
});

app.get("/wrapped/:username", async (req: Request, res: Response) => {
 const username = req.params.username as string;
  try {
    const [userData, repos, events] = await Promise.all([
      getUserData(username),
      getRepos(username),
      getContributions(username)
    ]);
    const languages = await getLanguages(repos);
    const card = generateCard(username, userData, repos, languages, events);
    res.send(card);
  } catch (error: any) {
    res.status(404).send(`
      <html><body style="background:#0d1117;color:#e6edf3;font-family:sans-serif;text-align:center;padding:4rem;">
        <h1>❌ User not found</h1>
        <p style="color:#8b949e;margin-top:1rem;">Could not find GitHub user: ${username}</p>
        <a href="/" style="color:#58a6ff;margin-top:2rem;display:block;">← Go back</a>
      </body></html>
    `);
  }
});

app.listen(PORT, () => {
  console.log(`🎁 GitWrapped running on http://localhost:${PORT}`);
});