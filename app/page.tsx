import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import { fetchMovies } from "@/lib/api";

export default async function Home() {
  const popular = await fetchMovies("/movie/popular");
  const topRated = await fetchMovies("/movie/top_rated");
  const upcoming = await fetchMovies("/movie/upcoming");
  const nowPlaying = await fetchMovies("/movie/now_playing");

  return (
    <main className="bg-black min-h-screen text-white">
      <Header />

      {/* Hero Banner */}
      <Hero movie={popular.results[0]} />

      <div className="px-6 py-10 space-y-10">
        <MovieRow title="Popular" movies={popular.results} />
        <MovieRow title="Top Rated" movies={topRated.results} />
        <MovieRow title="Upcoming" movies={upcoming.results} />
        <MovieRow title="Now Playing" movies={nowPlaying.results} />
      </div>
    </main>
  );
}
