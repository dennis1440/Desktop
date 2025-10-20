import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import MovieDashboard from "./pages/MovieDashboard";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/movie-dashboard" element={<MovieDashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
