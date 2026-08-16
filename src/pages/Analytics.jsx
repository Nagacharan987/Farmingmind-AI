import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  const cropData = [
    { month: "Jan", predictions: 120 },
    { month: "Feb", predictions: 200 },
    { month: "Mar", predictions: 300 },
    { month: "Apr", predictions: 450 },
    { month: "May", predictions: 600 },
  ];

  const diseaseData = [
    { name: "Healthy", value: 40 },
    { name: "Blight", value: 30 },
    { name: "Rust", value: 20 },
    { name: "Leaf Spot", value: 10 },
  ];

  const weatherData = [
    { day: "Mon", temp: 28 },
    { day: "Tue", temp: 31 },
    { day: "Wed", temp: 29 },
    { day: "Thu", temp: 34 },
    { day: "Fri", temp: 30 },
  ];

  const COLORS = ["#22c55e", "#ef4444", "#f97316", "#3b82f6"];

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-4xl font-bold mb-8">
            📊 Analytics Dashboard
          </h1>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Crop Trends */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="font-bold mb-4">
                🌾 Crop Prediction Trends
              </h2>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={cropData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="predictions"
                    stroke="#22c55e"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Disease Statistics */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="font-bold mb-4">
                📷 Disease Detection Statistics
              </h2>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={diseaseData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >
                    {diseaseData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Weather Trends */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="font-bold mb-4">
                ☁️ Weather Trends
              </h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weatherData}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="temp"
                    fill="#3b82f6"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* AI Queries */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="font-bold mb-4">
                🤖 AI Query Statistics
              </h2>

              <div className="text-center mt-16">
                <p className="text-6xl font-bold text-purple-600">
                  320
                </p>

                <p className="text-gray-500">
                  Total Queries
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;