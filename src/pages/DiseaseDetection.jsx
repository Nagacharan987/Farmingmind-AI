import { useState } from "react";
import axios from "axios";

function DiseaseDetection() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!image) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/detect-disease",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Error detecting disease");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6 text-green-700">
        🔍 Disease Detection
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="mb-4"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-64 h-64 object-cover rounded-lg mb-4"
          />
        )}

        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-6 py-2 rounded-lg"
        >
          Detect Disease
        </button>

        {result && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h2 className="text-xl font-bold">
              Disease:
            </h2>
            <p className="text-lg">{result.disease}</p>

            <h2 className="text-xl font-bold mt-3">
              Confidence:
            </h2>
            <p className="text-lg">{result.confidence}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DiseaseDetection;