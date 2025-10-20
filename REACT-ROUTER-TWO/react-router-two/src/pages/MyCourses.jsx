import { Link } from "react-router";

function MyCourses() {
  return (
    <>
      <div>
        <h1>These are all the courses we offer</h1>
        <ul>
          <li>
            <Link to={"/my-courses/programming"}>Programming</Link>
          </li>
          <li>
            <Link to={"/my-courses/marketing"}>Marketing</Link>
          </li>
          <li>Data Analytics</li>
          <li>Design</li>
        </ul>
      </div>
    </>
  );
}

export default MyCourses;
