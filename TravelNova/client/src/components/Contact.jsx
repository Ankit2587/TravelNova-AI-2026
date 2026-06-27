function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24">

      <h2 className="text-5xl font-bold text-center text-white">
        Contact <span className="text-cyan-400">Developer</span>
      </h2>

      <div className="mt-12 bg-white/10 backdrop-blur-xl rounded-3xl p-10">

        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <h3 className="text-2xl font-bold text-cyan-400 mb-6">
              👨‍💻 Developer Details
            </h3>

            <div className="space-y-5 text-lg text-gray-300">

              <p>
                <span className="text-white font-semibold">Name:</span> Ankit
              </p>

              <p>
                <span className="text-white font-semibold">College:</span> UPES Dehradun
              </p>

              <p>
                <span className="text-white font-semibold">Course:</span> B.Tech CSE
              </p>

              <p>
                <span className="text-white font-semibold">Project:</span> TravelNova AI
              </p>

              <p>
                <span className="text-white font-semibold">Email:</span> at7196776@gmail.com
              </p>

              <p>
                <span className="text-white font-semibold">Phone:</span> +91 XXXXXXXXXX
              </p>

            </div>
          </div>

          <div className="bg-slate-800 rounded-2xl p-8">

            <h3 className="text-2xl font-bold text-cyan-400 mb-6">
              🌍 About TravelNova
            </h3>

            <p className="text-gray-300 leading-8">
              TravelNova is an AI-powered travel planner that generates
              personalized travel itineraries based on destination,
              budget, trip duration and travel style.
            </p>

            <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl text-white font-bold transition">
              Connect
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;