import "./Navbar.css";
function Navbar() {
  return (
    <nav>
      <h2>My logo</h2>
      <div>
        <button className="login--btn">Login</button>
        <button className="signup--btn">Sign up</button>
      </div>
    </nav>
  );
}

export default Navbar;
