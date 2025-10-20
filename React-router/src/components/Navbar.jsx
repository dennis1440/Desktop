import { link } from "react-router";

function Navbar() {
  return (
    <nav>
      <h1>learnhub</h1>

      <ul>
        <li>
          <link to="/">Home</link>
        </li>

        <li>
          <link to="/my-courses">view courses</link>
        </li>

        <li>
          <link to="/about">About learnHub</link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
