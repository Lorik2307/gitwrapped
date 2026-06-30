export function generateCard(username: string, userData: any, repos: any[], languages: Record<string, number>, events: any[]) {
  
  // Top languages
  const sortedLangs = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([lang]) => lang);

  // Stats
  const totalStars = repos.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0);
  const totalForks = repos.reduce((acc: number, repo: any) => acc + repo.forks_count, 0);
  const topRepo = repos.sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)[0];
  const pushEvents = events.filter((e: any) => e.type === "PushEvent");
  const lateNightCommits = events.filter((e: any) => {
    const hour = new Date(e.created_at).getHours();
    return hour >= 22 || hour <= 4;
  }).length;

  const langColors: Record<string, string> = {
    Python: "#3776AB",
    TypeScript: "#007ACC",
    JavaScript: "#F7DF1E",
    "C#": "#239120",
    Java: "#007396",
    Go: "#00ADD8",
    Rust: "#DEA584",
    HTML: "#E34F26",
    CSS: "#1572B6",
    Other: "#6e7681"
  };

  const langBadges = sortedLangs.map(lang => `
    <span style="background: ${langColors[lang] || '#6e7681'}; color: white; padding: 4px 12px; border-radius: 20px; font-size: 13px; font-weight: 600;">
      ${lang}
    </span>
  `).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GitWrapped — ${username}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0d1117;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    .card {
      background: linear-gradient(135deg, #161b22 0%, #0d1117 100%);
      border: 1px solid #30363d;
      border-radius: 20px;
      padding: 2.5rem;
      max-width: 600px;
      width: 100%;
      box-shadow: 0 0 60px rgba(88, 166, 255, 0.1);
    }
    .header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
    .avatar { width: 70px; height: 70px; border-radius: 50%; border: 3px solid #58a6ff; }
    .name { font-size: 1.5rem; font-weight: 700; color: #e6edf3; }
    .subtitle { color: #8b949e; font-size: 0.9rem; margin-top: 4px; }
    .badge {
      background: linear-gradient(90deg, #58a6ff, #a371f7);
      color: white;
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      margin-left: auto;
    }
    .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem; }
    .stat-box {
      background: #21262d;
      border: 1px solid #30363d;
      border-radius: 12px;
      padding: 1rem;
      text-align: center;
    }
    .stat-number { font-size: 1.8rem; font-weight: 800; color: #58a6ff; }
    .stat-label { font-size: 0.75rem; color: #8b949e; margin-top: 4px; }
    .section { margin-bottom: 1.5rem; }
    .section-title { color: #8b949e; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.75rem; }
    .langs { display: flex; flex-wrap: wrap; gap: 8px; }
    .top-repo {
      background: #21262d;
      border: 1px solid #30363d;
      border-radius: 12px;
      padding: 1rem;
    }
    .repo-name { color: #58a6ff; font-weight: 600; font-size: 1rem; }
    .repo-desc { color: #8b949e; font-size: 0.85rem; margin-top: 4px; }
    .repo-stats { display: flex; gap: 1rem; margin-top: 8px; color: #8b949e; font-size: 0.8rem; }
    .fun-fact {
      background: linear-gradient(135deg, #1f2937, #111827);
      border: 1px solid #a371f7;
      border-radius: 12px;
      padding: 1rem;
      color: #e6edf3;
      font-size: 0.9rem;
      text-align: center;
    }
    .footer { text-align: center; margin-top: 1.5rem; color: #8b949e; font-size: 0.75rem; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <img class="avatar" src="${userData.avatar_url}" alt="${username}">
      <div>
        <div class="name">${userData.name || username}</div>
        <div class="subtitle">@${username} • ${userData.location || "Planet Earth"}</div>
      </div>
      <div class="badge">🎁 GitWrapped</div>
    </div>

    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-number">${repos.length}</div>
        <div class="stat-label">Repositories</div>
      </div>
      <div class="stat-box">
        <div class="stat-number">${totalStars}</div>
        <div class="stat-label">Total Stars</div>
      </div>
      <div class="stat-box">
        <div class="stat-number">${userData.followers}</div>
        <div class="stat-label">Followers</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">🌐 Top Languages</div>
      <div class="langs">${langBadges}</div>
    </div>

    <div class="section">
      <div class="section-title">⭐ Most Popular Project</div>
      <div class="top-repo">
        <div class="repo-name">${topRepo?.name || "N/A"}</div>
        <div class="repo-desc">${topRepo?.description || "No description"}</div>
        <div class="repo-stats">
          <span>⭐ ${topRepo?.stargazers_count || 0} stars</span>
          <span>🍴 ${topRepo?.forks_count || 0} forks</span>
          <span>📝 ${topRepo?.language || "Unknown"}</span>
        </div>
      </div>
    </div>

    <div class="fun-fact">
      🌙 You made <strong>${lateNightCommits}</strong> late night commits — you're a true night owl! 
      With <strong>${pushEvents.length}</strong> push events in total, you've been busy!
    </div>

    <div class="footer">Generated by GitWrapped 🎁 • gitwrapped.dev</div>
  </div>
</body>
</html>`;
}