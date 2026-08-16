import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function CropRecommendation() {
  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = async () => {
    const response = await axios.post(
      "http://127.0.0.1:5000/recommend-crop",
      formData
    );

    setResult(response.data.recommended_crop);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">
          🌾 Crop Recommendation
        </h1>

        {/* Your form remains here */}

        {result && (
          <div className="mt-6 text-2xl font-bold text-green-700">
            Recommended Crop: {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default CropRecommendation;