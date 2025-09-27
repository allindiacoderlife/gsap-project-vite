import { Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FindStore from "./pages/FindStore";
import Programs from "./pages/Programs";
import Shop from "./pages/Shop";
import TastyTalk from "./pages/TastyTalk";

const App = () => {
  const [showSplash, setShowSplash] = useState(false);
  const location = useLocation();

  const handleLogoClick = () => {
    // Only show splash screen when on home page
    if (location.pathname === "/") {
      setShowSplash(true);
    }
  };

  return (
    <main>
      <NavBar onLogoClick={handleLogoClick} />
      <Routes>
        <Route 
          path="/" 
          element={
            <Home 
              showSplash={showSplash} 
              setShowSplash={setShowSplash} 
            />
          } 
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/find-store" element={<FindStore />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/tasty-talk" element={<TastyTalk />} />
      </Routes>
    </main>
  );
};

export default App;
