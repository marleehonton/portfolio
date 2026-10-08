import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Layout() {
  return (
    <div className="site-shell">
      <Navbar />
      <main id="top" className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
