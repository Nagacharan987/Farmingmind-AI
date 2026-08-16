import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Settings() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-4xl font-bold mb-6">
            ⚙️ Settings
          </h1>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <div className="mb-4">
              <label className="block font-medium">
                Name
              </label>

              <input
                type="text"
                value="Kalyan Reddy"
                className="border p-2 rounded-lg w-full"
                readOnly
              />
            </div>

            <div className="mb-4">
              <label className="block font-medium">
                Email
              </label>

              <input
                type="text"
                value="kalyan@example.com"
                className="border p-2 rounded-lg w-full"
                readOnly
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;