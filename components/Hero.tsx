import Image from 'next/image';
export default function Hero({ movie }){
  return (
    <div className="relative h-[60vh] w-full">
      <Image src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt={movie.title} fill className="object-cover opacity-80"/>
      <div className="absolute bottom-10 left-10 text-4xl font-bold">{movie.title}</div>
    </div>
  );
}
