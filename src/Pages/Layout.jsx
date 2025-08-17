import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Login from "./Login";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

export default Layout;
