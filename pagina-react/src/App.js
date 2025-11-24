import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Personajes from "./pages/personajes";
import Historia from "./pages/historia";
import Habilidades from "./pages/habilidades";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personajes" element={<Personajes />} />
        <Route path="/historia" element={<Historia />} />
        <Route path="/habilidades" element={<Habilidades />} />
      </Routes>
    </Router>
  );
}

export default App;
