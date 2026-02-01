import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedRoutes from "./AnimatedRoutes";

export default function App() {
  return (
    <Router>
      <div className="page-wrapper">
        <Navbar />

        {/* ONLY this animates */}
        <main className="page-content">
          <AnimatedRoutes />
        </main>

        {/* Footer NEVER animates */}
        <Footer />
      </div>
    </Router>
  );
}
