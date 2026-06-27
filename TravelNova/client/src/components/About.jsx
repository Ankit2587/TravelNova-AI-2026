function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-24">

      <h2 className="text-5xl font-bold text-center text-white">
        About <span className="text-cyan-400">TravelNova</span>
      </h2>

      <p className="mt-8 text-center text-gray-300 max-w-3xl mx-auto text-lg">
        TravelNova is an AI-powered travel planner that creates personalized
        itineraries based on destination, budget, duration and travel style.
        It helps travelers discover hotels, restaurants and travel tips within
        seconds.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-16">

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">
          <h3 className="text-3xl">🤖</h3>
          <h4 className="text-cyan-400 text-xl font-bold mt-3">
            AI Planning
          </h4>
          <p className="text-gray-300 mt-4">
            Personalized itineraries using AI.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">
          <h3 className="text-3xl">🌍</h3>
          <h4 className="text-cyan-400 text-xl font-bold mt-3">
            Smart Destinations
          </h4>
          <p className="text-gray-300 mt-4">
            Discover amazing places worldwide.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center">
          <h3 className="text-3xl">💰</h3>
          <h4 className="text-cyan-400 text-xl font-bold mt-3">
            Budget Friendly
          </h4>
          <p className="text-gray-300 mt-4">
            Plan trips according to your budget.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;