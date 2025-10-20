import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Mycourses from "./pages/MyCourses";
import About from "./pages/ About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/my-courses" element={<my courses />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
