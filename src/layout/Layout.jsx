import { lazy, Suspense } from "react";
import Navbar from "./navbar";

const Footer = lazy(() => import("./footer"));

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="grow min-h-screen">{children}</main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Layout;
