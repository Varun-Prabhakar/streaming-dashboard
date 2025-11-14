import MovieCard from './MovieCard';

export default function MovieRow({ title, movies }){
  return (
    <section className="p-5">
      <h2 className="text-xl mb-3">{title}</h2>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {movies.map((m)=> <MovieCard key={m.id} movie={m}/>)}
      </div>
    </section>
  );
}
