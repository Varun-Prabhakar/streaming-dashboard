import Image from 'next/image';
import Link from 'next/link';

export default function MovieCard({ movie }){
  return (
    <Link href={`/movie/${movie.id}`} className="min-w-[150px]">
      <Image
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
        width={150}
        height={225}
        className="rounded-lg"
      />
    </Link>
  );
}
