import { fetchMovieById } from "@/lib/api";
import Image from "next/image";

export default async function MoviePage({ params }){
  const movie = await fetchMovieById(params.id);

  return (
    <div className="p-10 flex gap-10">
      <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} width={300} height={450}/>
      <div>
        <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
        <p className="opacity-80">{movie.overview}</p>
      </div>
    </div>
  );
}
