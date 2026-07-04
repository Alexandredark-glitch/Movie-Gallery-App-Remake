import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.jsx";

import Favorite from "./Pages/Favorites.jsx"; 
import GooeyNav from './components/GooeyNav.jsx';

const App = () => {
  const items = [
    { label: "Home", href: "/" },
    { label: "Favorites", href: "/favorite" },
  ];

  return (
    <main className="relative min-h-screen bg-[#030014]">
      <div className="pattern absolute inset-0 z-5" />
      <div className="sticky top-5 z-50 flex justify-center items-center pt-5 pb-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-lg max-w-2xl mx-auto">
        <div style={{ height: '50px', position: 'relative' }}>
          <GooeyNav
            items={items}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>
      </div>
      <div className="wrapper relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorite" element={<Favorite />} />
        </Routes>
      </div>
    </main>
  );
};

export default App;