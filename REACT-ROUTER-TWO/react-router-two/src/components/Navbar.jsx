import { Link } from "react-router";

function Navbar() {
  return (
    <nav>
      <div>
        <h3>TechInvest</h3>
      </div>

      <ul>
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/my-courses"}>View Our Courses</Link>
        </li>
        <li>
          <Link to={"/our-history"}>Our Journey</Link>
        </li>
        <li>
          <Link to={"/founders"}>TechInvest Founders</Link>
        </li>
        <li>
          <Link to={"/workshops"}>Workshops</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
