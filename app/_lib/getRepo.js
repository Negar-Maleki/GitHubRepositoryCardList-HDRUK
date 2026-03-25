import { notFound } from "next/navigation";

export async function getRepo({ username }) {
  if (!username) {
    username = "vercel";
  }
  let res = await fetch(`https://api.github.com/users/${username}/repos`);

  if (!res.ok) {
    if (res.status === 404) {
      res = await fetch(`https://api.github.com/users/vercel/repos`);
      if (!res.ok)
        return {
          error: "User not found and fallback user 'vercel' also not found.",
          data: [],
        };
      return {
        error: "User not found. Showing fallback repositories for 'vercel'.",
        data: await res.json(),
      };
    } else if (res.status === 403) {
      return {
        error:
          "User not found and fallback user 'vercel' also not API rate limit exceeded. Please try again later.",
        data: [],
      };
    } else {
      return {
        error: `Failed to fetch repositories: ${res.statusText}`,
        data: [],
      };
    }
  }
  const data = await res.json();

  if (!Array.isArray(data)) {
    notFound();
  }
  return { error: "", data };
}
