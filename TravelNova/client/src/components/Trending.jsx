import DestinationCard from "./DestinationCard";

const goa =
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80";

const manali =
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=80";

const bali =
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80";

const paris =
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80";

function Trending() {
  return (
    <section className="max-w-7xl mx-auto mt-28 px-6">
      <h2 className="text-5xl font-bold text-center">
        🔥 Trending Destinations
      </h2>

      <p className="text-gray-400 text-center mt-4">
        Discover the most loved places by travelers.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        <DestinationCard
          image={goa}
          title="Goa"
          country="India"
        />

        <DestinationCard
          image={manali}
          title="Manali"
          country="India"
        />

        <DestinationCard
          image={bali}
          title="Bali"
          country="Indonesia"
        />

        <DestinationCard
          image={paris}
          title="Paris"
          country="France"
        />
      </div>
    </section>
  );
}

export default Trending;