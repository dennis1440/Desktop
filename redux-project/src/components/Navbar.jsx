import { Link } from "react-router";

function Navbar() {
  return (
    <nav className="shadow border-b px-4 py-2 flex justify-between">
      <div className="container mx-auto">
        <h4 className="text-red-800 font-mono text-lg font-bold">
          Movie world
        </h4>

        <div className="flex gap-6">
          <Link
            className="hover:underline underline-offset-4 hover:text-red-800"
            to={"/"}
          >
            Home
          </Link>
          <Link
            className="hover:underline underline-offset-4 hover:text-red-800"
            to={"/movie-dashboard"}
          >
            Movie Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
