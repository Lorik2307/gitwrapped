import axios from "axios";

const GITHUB_API = "https://api.github.com";
const headers = { "User-Agent": "GitWrapped-App" };

export async function getUserData(username: string): Promise<any> {
  const response = await axios.get(`${GITHUB_API}/users/${username}`, { headers });
  return response.data;
}

export async function getRepos(username: string): Promise<any[]> {
  const response = await axios.get(
    `${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated`,
    { headers }
  );
  return response.data;
}

export async function getContributions(username: string): Promise<any[]> {
  const response = await axios.get(
    `${GITHUB_API}/users/${username}/events?per_page=100`,
    { headers }
  );
  return response.data;
}

export async function getLanguages(repos: any[]): Promise<Record<string, number>> {
  const langCount: Record<string, number> = {};
  for (const repo of repos.slice(0, 10)) {
    try {
      const res = await axios.get(repo.languages_url, { headers });
      const data = res.data as Record<string, number>;
      for (const lang of Object.keys(data)) {
        langCount[lang] = (langCount[lang] || 0) + data[lang];
      }
    } catch {}
  }
  return langCount;
}