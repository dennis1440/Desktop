import AddMovie from "../components/AddMovie";
import DisplayMovies from "../components/DisplayMovies";

function MovieDashboard() {
  return (
    <div className="py-16 px-4 container mx-auto">
      <h1 className="text-red-800 text-3xl text-center font-mono font-semibold">
        Manage all your movies here
      </h1>

      <AddMovie />

      <DisplayMovies />
    </div>
  );
}

export default MovieDashboard;
