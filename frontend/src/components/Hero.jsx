function Hero() {
  return (
    <div className="bg-gradient-to-r from-green-700 to-green-500 text-white p-10 rounded-xl shadow-lg">
      <h1 className="text-5xl font-bold mb-4">
        🌱 FarmMind AI
      </h1>

      <h2 className="text-2xl mb-4">
        Intelligent Farming and Crop Advisory System
      </h2>

      <p className="text-lg mb-6">
        Empowering farmers with AI, Machine Learning,
        and Smart Agriculture Solutions.
      </p>

      <button className="bg-white text-green-700 px-6 py-3 rounded-lg font-bold">
        Get Started
      </button>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">

  <div className="bg-white p-6 rounded-2xl shadow-lg">
    <h3 className="text-gray-500">Crop Predictions</h3>
    <p className="text-3xl font-bold text-green-600">1250</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow-lg">
    <h3 className="text-gray-500">Disease Detections</h3>
    <p className="text-3xl font-bold text-blue-600">876</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow-lg">
    <h3 className="text-gray-500">Weather Advisories</h3>
    <p className="text-3xl font-bold text-orange-600">543</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow-lg">
    <h3 className="text-gray-500">AI Queries</h3>
    <p className="text-3xl font-bold text-purple-600">320</p>
  </div>

</div>
    </div>
  );
}

export default Hero;