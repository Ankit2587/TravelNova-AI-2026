import Trending from "./components/Trending";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchCard from "./components/SearchCard";
import Stats from "./components/Stats";
import TripCards from "./components/TripCards";
import { useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
function App() {
  const [travelStyle, setTravelStyle] = useState("Adventure");
  return (
    <>
      <Background />

      <div className="min-h-screen text-white">
        <Navbar />
        <Hero
  travelStyle={travelStyle}
  setTravelStyle={setTravelStyle}
/>
        <TripCards />
        <SearchCard
  travelStyle={travelStyle}
  setTravelStyle={setTravelStyle}
/>
        <Stats />
        <Trending />
        
<About />
<Contact />
      </div>
    </>
  );
}

export default App;