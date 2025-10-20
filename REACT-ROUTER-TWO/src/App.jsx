import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import MyCourses from "./pages/MyCourses";
import History from "./pages/OurHistory";
import Founders from "./pages/Founders";
import Workshops from "./pages/Workshops";
import MainLayout from "./layouts/MainLayout";
import programming from "./pages/my-course-sub-pages/Programming";
import Marketing from "./pages/my-course-sub-pages/Marketing";
import FounderDetails from "./pages/FounderDetails";

function App() {
  return (
    <Routes>
      <Route path="/home" element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="/my-courses" element={<MyCourses />}>
          <Route path="/programming" element={<programming />} />
          <Route path="/marketing" element={<Marketing />} />
        </Route>

        <Route path="/our-history" element={<History />} />

        <Route path="/founders">
          <Route index element={<Founders />} />
          <Route path=":founders_id" element={<FounderDetails />} />
        </Route>

        <Route path="/workshops" element={<Workshops />} />
      </Route>
    </Routes>
  );
}

export default App;
