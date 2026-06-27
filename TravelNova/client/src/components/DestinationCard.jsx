function DestinationCard({ image, title, country }) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:scale-105 duration-300 cursor-pointer">

      <img
        src={image}
        alt={title}
        className="w-full h-56 object-cover group-hover:scale-110 duration-500"
      />

      <div className="p-5">
        <h3 className="text-2xl font-bold">{title}</h3>

        <p className="text-gray-400 mt-2">{country}</p>
      </div>

    </div>
  );
}

export default DestinationCard;