const BASE = process.env.TMDB_API_BASE!;
const KEY = process.env.TMDB_API_KEY!;

// Fetch list endpoints
export async function fetchMovies(endpoint: string) {
  const res = await fetch(
    `${BASE}${endpoint}?api_key=${KEY}&language=en-US`
  );

  if (!res.ok) {
    console.error("Failed to fetch:", await res.text());
    throw new Error("Failed to fetch TMDB data");
  }

  return res.json();
}

// Fetch movie by ID
export async function fetchMovieById(id: string) {
  const res = await fetch(
    `${BASE}/movie/${id}?api_key=${KEY}&language=en-US`
  );

  if (!res.ok) {
    console.error("Failed to fetch movie:", await res.text());
    throw new Error("Failed movie");
  }

  return res.json();
}
