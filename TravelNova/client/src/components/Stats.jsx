function Stats() {
  return (
    <section className="max-w-6xl mx-auto mt-24">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-5xl font-bold text-cyan-400">25K+</h2>
          <p className="text-gray-400 mt-2">Trips Planned</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-cyan-400">180+</h2>
          <p className="text-gray-400 mt-2">Countries</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-cyan-400">4.9★</h2>
          <p className="text-gray-400 mt-2">User Rating</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-cyan-400">24/7</h2>
          <p className="text-gray-400 mt-2">AI Assistant</p>
        </div>

      </div>

    </section>
  );
}

export default Stats;