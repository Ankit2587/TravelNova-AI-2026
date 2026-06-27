import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero({ travelStyle, setTravelStyle }) {
  return (
    <section
    id="home"
    className="max-w-7xl mx-auto px-6 pt-32 text-center min-h-[70vh] flex flex-col justify-center">

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mx-auto px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
      >
        ✈ AI Powered Travel Planner
      </motion.span>

      <motion.h1
        className="mt-8 text-7xl md:text-8xl font-black leading-tight text-white drop-shadow-2xl"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Explore The World
        <br />
        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
          With AI
        </span>
      </motion.h1>

      <motion.p
        className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        Generate complete travel itineraries, discover amazing destinations,
        optimize your budget and plan unforgettable journeys in seconds.
      </motion.p>

      <motion.div
        className="flex justify-center gap-5 mt-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-3">
          Start Planning
          <FaArrowRight />
        </button>

        <button className="border border-gray-500 px-8 py-4 rounded-xl text-white hover:bg-white/10 transition-all duration-300">
          Watch Demo
        </button>
      </motion.div>

      <motion.div
        className="mt-16 flex flex-wrap justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
      >
        {[
  "Beach",
  "Mountains",
  "Honeymoon",
  "Family",
  "Adventure",
  "City",
  "Luxury",
  "International",
].map((item) => (
  <button
    key={item}
    onClick={() => setTravelStyle(item)}
    className={`px-6 py-3 rounded-full border transition-all duration-300 ${
      travelStyle === item
        ? "bg-cyan-500 border-cyan-500 text-white"
        : "bg-white/10 border-white/20 text-white hover:bg-cyan-500 hover:border-cyan-500"
    }`}
  >
    {item}
  </button>
))}


      </motion.div>

    </section>
  );
}

export default Hero;