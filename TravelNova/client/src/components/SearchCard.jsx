import { useState, useEffect } from "react";
import API from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Select from "react-select";

function SearchCard({ travelStyle, setTravelStyle }) {
 const [trip, setTrip] = useState({
  destination: "",
  budget: "",
  days: "",
  travelStyle,
});
useEffect(() => {
  setTrip((prev) => ({
    ...prev,
    travelStyle,
  }));
}, [travelStyle]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value,
    });
  };

  const generateTrip = async () => {
    if (!trip.destination || !trip.budget || !trip.days) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      setResult("");

      const { data } = await API.post("/generate-trip", trip);

      if (data.success) {
        setResult(data.trip);
      } else {
        alert("Failed to generate trip.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
const travelOptions = [
  { value: "Adventure", label: "🎒 Adventure" },
  { value: "Luxury", label: "💎 Luxury" },
  { value: "Couple", label: "💕 Couple" },
  { value: "Family", label: "👨‍👩‍👧 Family" },
  { value: "Beach", label: "🏖 Beach" },
  { value: "Mountains", label: "🏔 Mountains" },
  { value: "City", label: "🏙 City" },
  { value: "International", label: "🌍 International" },
];
  return (
    <>
    <section id="trips">
      <div className="max-w-6xl mx-auto mt-12 bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
          <input
            type="text"
            name="destination"
            placeholder="📍 Destination"
            value={trip.destination}
            onChange={handleChange}
            className="bg-slate-800 text-white p-4 rounded-xl outline-none"
          />

          <input
            type="number"
            name="budget"
            placeholder="💰 Budget"
            value={trip.budget}
            onChange={handleChange}
            className="bg-slate-800 text-white p-4 rounded-xl outline-none"
          />

          <input
            type="number"
            name="days"
            placeholder="📅 Days"
            value={trip.days}
            onChange={handleChange}
            className="bg-slate-800 border border-cyan-500/20 focus:border-cyan-400 text-white p-4 rounded-2xl outline-none transition-all duration-300"
          />

         <Select
  options={travelOptions}
  value={travelOptions.find(
    (option) => option.value === travelStyle
  )}
  onChange={(selected) => setTravelStyle(selected.value)}
  isSearchable={false}
  styles={{
    control: (base) => ({
      ...base,
      backgroundColor: "#1e293b",
      borderColor: "#06b6d4",
      borderRadius: "16px",
      minHeight: "56px",
      color: "white",
      boxShadow: "none",
    }),
    singleValue: (base) => ({
      ...base,
      color: "white",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#1e293b",
      borderRadius: "16px",
      overflow: "hidden",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#0891b2" : "#1e293b",
      color: "white",
      cursor: "pointer",
    }),
    input: (base) => ({
      ...base,
      color: "white",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#cbd5e1",
    }),
  }}
/>

          <button
            onClick={generateTrip}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 rounded-2xl text-white font-bold shadow-lg shadow-cyan-500/40"
          >
            {loading ? (
  <div className="flex items-center justify-center gap-3">
    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    <span>AI Planning...</span>
  </div>
) : (
  "✨ Generate Trip"
)}
          </button>
        </div>
      </div>

      {result && (
  <>
    {/* Destination Banner */}
    <div className="max-w-6xl mx-auto mt-10">
      <div className="relative overflow-hidden rounded-3xl">
        <img
          src={`https://source.unsplash.com/1600x500/?${trip.destination},travel`}
          alt={trip.destination}
          className="w-full h-72 object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="absolute bottom-8 left-8">
          <h2 className="text-5xl font-bold text-white">
            📍 {trip.destination}
          </h2>

          <p className="mt-2 text-gray-200 text-lg">
            {trip.days} Days • ₹{trip.budget} • {trip.travelStyle}
          </p>
        </div>
      </div>
    </div>

    {/* AI Result */}
    <div className="max-w-6xl mx-auto mt-8 bg-white/10 backdrop-blur-2xl rounded-[35px] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.4)] border border-white/20 hover:scale-[1.01] transition-all duration-500">

      <h2 className="text-3xl font-bold mb-6 text-cyan-400">
        ✈️ Your AI Travel Plan
      </h2>

      <div className="prose prose-invert prose-lg max-w-none
prose-headings:text-cyan-300
prose-headings:font-bold
prose-p:text-gray-200
prose-li:text-gray-300
prose-strong:text-white">
        
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {result}
        </ReactMarkdown>
      </div>

    </div>
  
  </>
)}
  </section>
    </>
  );
}

export default SearchCard;