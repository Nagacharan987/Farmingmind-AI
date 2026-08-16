import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Sprout,
  ScanLine,
  CloudSun,
  FlaskConical,
  Bot,
  BarChart3,
  Settings,
  Leaf
} from "lucide-react";

function Sidebar() {
  const location = useLocation();

  const items = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/crop", label: "Crop Recommendation", icon: Sprout },
    { to: "/disease", label: "Disease Detection", icon: ScanLine },
    { to: "/weather", label: "Weather Advisory", icon: CloudSun },
    { to: "/fertilizer", label: "Fertilizer Recommendation", icon: FlaskConical },
    { to: "/assistant", label: "AI Assistant", icon: Bot },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings }
  ];

  return (
    <aside className="w-72 min-h-screen bg-white border-r shadow-sm">
      <div className="flex items-center gap-3 p-6 border-b">
        <div className="bg-green-600 p-2 rounded-xl">
          <Leaf className="text-white" size={20} />
        </div>

        <div>
          <h1 className="font-bold text-xl">
            FarmMind <span className="text-green-600">AI</span>
          </h1>

          <p className="text-xs text-gray-500 uppercase">
            AgriTech Platform
          </p>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all
              ${
                location.pathname === item.to
                  ? "bg-green-600 text-white"
                  : "hover:bg-green-100"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="m-4 p-4 rounded-2xl bg-green-50">
        <h3 className="font-semibold">
          Smart Farming
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          AI-powered crop, disease, weather and fertilizer recommendations.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;