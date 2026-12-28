import { Outlet } from "react-router";
import PublicNavbar from "@/components/shared/PublicNavbar";
import Footer from "@/components/shared/Footer";

export default function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicNavbar />

      <div className="flex-1">
        <Outlet />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4">
        <Footer />
      </div>
    </div>
  );
}
