import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./footer";
import "../App.css";

export default function Base({ children }) {
  return (
    <div className="base-layout">
      <Navbar />
      <div className="base-body">
        <Sidebar />
        <main className="base-main">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
