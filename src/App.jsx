import { Routes, Route, Link } from "react-router-dom";
import Search from "./pages/Search";
import History from "./pages/History";

export default function App() {
  return (
    <div>
      <nav className="navbar">
        <Link className="nav-link" to="/">
          Home
        </Link>
        <Link className="nav-link" to="/history">
          History
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Search />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  );
}
