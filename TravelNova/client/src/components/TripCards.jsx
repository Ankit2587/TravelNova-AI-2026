const trips = [
  {
    title: "GOA",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400",
  },
  {
    title: "MANALI",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400",
  },
  {
    title: "BALI",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400",
  },
  {
    title: "PARIS",
    image: "https://images.unsplash.com/photo-1431274172761-fca41d930114?w=400",
  },
  {
    title: "DUBAI",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400",
  },
];

function TripCards() {
  return (
    <div className="max-w-6xl mx-auto mt-10 overflow-hidden">
      <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar">
        {trips.map((trip) => (
          <div
            key={trip.title}
            className="min-w-[180px] bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 hover:scale-105 transition duration-300"
          >
            <img
              src={trip.image}
              alt={trip.title}
              className="h-40 w-full object-cover"
            />

            <div className="p-4 text-center">
              <h3 className="font-bold text-white">{trip.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TripCards;