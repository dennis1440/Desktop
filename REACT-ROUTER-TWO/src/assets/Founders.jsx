import { Link } from "react-router";

function Founders() {
  return (
    <>
      <div>
        <h1> Meet our Awesome Founders</h1>
        <p>
          <link to={"/founders/1"}>Momoh Yusuf</link>
        </p>
        <p>
          <link to={"/founders/2"}>John Doe</link>
        </p>
        <p>
          <link to={"/founders/3"}>John Elizabeth</link>
        </p>
      </div>
    </>
  );
}

export default Founders;
