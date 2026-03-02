import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";


function App() {
  const { username } = useContext(AppContext);

  return (
    <BrowserRouter>
      <div className="app"> 
        {/* Navigation */}

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

          <div className="username-display">Welcome, {username}!</div>
        </nav>

        {/* Page content */}
        <div className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/Navbar" element={<Navbar />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
