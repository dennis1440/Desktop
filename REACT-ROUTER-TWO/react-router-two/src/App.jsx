import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import MyCourses from "./pages/MyCourses";
import History from "./pages/History";
import Founders from "./pages/Founders";
import Workshops from "./pages/Workshops";
import MainLayout from "./layouts/MainLayout";
import Programming from "./pages/my-course-sub-pages/Programming";
import Marketing from "./pages/my-course-sub-pages/Marketing";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="/my-courses">
          <Route index element={<MyCourses />} />
          <Route path="programming" element={<Programming />} />
          <Route path="marketing" element={<Marketing />} />
        </Route>

        <Route path="/our-history" element={<History />} />
        <Route path="/founders" element={<Founders />} />
        <Route path="/workshops" element={<Workshops />} />
      </Route>
    </Routes>
  );
}

export default App;
