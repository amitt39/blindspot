import { Outlet } from "react-router";
import PublicNavbar from "./PublicNavbar";

export default function PublicLayout() {
  return (
    <>
      <PublicNavbar />
      <Outlet />
    </>
  );
}
