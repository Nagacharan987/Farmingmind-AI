import { useState } from "react";
import axios from "axios";

function FertilizerRecommendation() {
  const [formData, setFormData] = useState({
    temperature: "",
    humidity: "",
    moisture: "",
    soil_type: "",
    crop_type: "",
    nitrogen: "",
    potassium: "",
    phosphorous: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getRecommendation = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/recommend-fertilizer",
        {
          temperature: Number(formData.temperature),
          humidity: Number(formData.humidity),
          moisture: Number(formData.moisture),
          soil_type: formData.soil_type,
          crop_type: formData.crop_type,
          nitrogen: Number(formData.nitrogen),
          potassium: Number(formData.potassium),
          phosphorous: Number(formData.phosphorous),
        }
      );

      setResult(response.data.recommended_fertilizer);
    } catch (error) {
      console.error(error);
      alert("Error getting fertilizer recommendation");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🧪 Fertilizer Recommendation</h1>

      <input name="temperature" placeholder="Temperature" onChange={handleChange} /><br /><br />
      <input name="humidity" placeholder="Humidity" onChange={handleChange} /><br /><br />
      <input name="moisture" placeholder="Moisture" onChange={handleChange} /><br /><br />

      <input name="soil_type" placeholder="Soil Type (Sandy/Loamy/Black/Red/Clayey)" onChange={handleChange} /><br /><br />

      <input name="crop_type" placeholder="Crop Type (Maize/Paddy/Cotton/Tobacco/Sugarcane)" onChange={handleChange} /><br /><br />

      <input name="nitrogen" placeholder="Nitrogen" onChange={handleChange} /><br /><br />
      <input name="potassium" placeholder="Potassium" onChange={handleChange} /><br /><br />
      <input name="phosphorous" placeholder="Phosphorous" onChange={handleChange} /><br /><br />

      <button onClick={getRecommendation}>
        Get Recommendation
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h2>Recommended Fertilizer:</h2>
          <h3>{result}</h3>
        </div>
      )}
    </div>
  );
}

export default FertilizerRecommendation;