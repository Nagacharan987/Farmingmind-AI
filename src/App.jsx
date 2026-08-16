import { BrowserRouter, Routes, Route } from "react-router-dom";
import DiseaseDetection from "./pages/DiseaseDetection";
import WeatherAdvisory from "./pages/WeatherAdvisory";
import Home from "./pages/Home";
import FertilizerRecommendation from "./pages/FertilizerRecommendation";
import CropRecommendation from "./pages/CropRecommendation";
import Assistant from "./pages/Assistant";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crop" element={<CropRecommendation />} />
        <Route path="/disease" element={<DiseaseDetection />} />
        <Route path="/fertilizer" element={<FertilizerRecommendation />} />
        <Route path="/weather" element={<WeatherAdvisory />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;