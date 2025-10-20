import { link } from "react-router";

function Navbar() {
  return (
    <nav>
      <div>
        <h3>TechInvest</h3>
      </div>

      <ul>
        <li>
          <link to={"/"}>Home</link>
        </li>
        <li>
          <link to={"/my-courses"}>View our Courses</link>
        </li>
        <li>
          <link to={"/our-history"}>Our History</link>
        </li>
        <li>
          <link to={"/founders"}>TechInvest Founders</link>
        </li>
        <li>
          <link to={"/workshops"}>Workshops</link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
