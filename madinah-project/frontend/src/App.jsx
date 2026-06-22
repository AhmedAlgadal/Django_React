import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />
        <Home />
      </div>
    </>
  );
}

export default App;