function Features() {
  const features = [
    {
      icon: "🌾",
      title: "Crop Recommendation",
      desc: "Get the best crop based on soil and weather conditions."
    },
    {
      icon: "🔍",
      title: "Disease Detection",
      desc: "Upload leaf images and identify diseases instantly."
    },
    {
      icon: "☁️",
      title: "Weather Advisory",
      desc: "Receive smart weather-based farming advice."
    },
    {
      icon: "🧪",
      title: "Fertilizer Recommendation",
      desc: "Find the right fertilizer using soil parameters."
    },
    {
      icon: "📈",
      title: "Market Prediction",
      desc: "Predict crop prices using AI models."
    },
    {
      icon: "🤖",
      title: "AI Assistant",
      desc: "Ask farming questions and get AI answers."
    }
  ];

  return (
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-6">
        Smart Farming Features
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <div className="text-4xl mb-3">
              {item.icon}
            </div>

            <h3 className="text-xl font-bold mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;