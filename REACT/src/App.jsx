import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  return (
    <section>
      <Navbar />
      <h1 style={{ backgroundColor: "red", color: "white", fontSize: "2rem" }}>
        Hello world
      </h1>
      <p className="first_text">How are you</p>
      <p className="second_text">This is great</p>
    </section>
  );
}

export default App;
