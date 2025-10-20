import { outlet } from "react-router";

function MainLayout() {
  return (
    <>
      <h1>Hello world</h1>
      <outlet />
    </>
  );
}

export default MainLayout;
