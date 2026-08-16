import { Bell, Moon, Search, User } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b bg-white shadow-sm">
      <div className="flex h-16 items-center px-6">

        <div className="relative flex-1 max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search crops, diseases, fertilizers..."
            className="w-full rounded-xl border py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="ml-auto flex items-center gap-3">

          <button className="p-2 rounded-lg border hover:bg-gray-100">
            <Moon size={18} />
          </button>

          <button className="relative p-2 rounded-lg border hover:bg-gray-100">
            <Bell size={18} />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-2 border rounded-xl px-3 py-2">
            <div className="bg-green-600 text-white p-2 rounded-lg">
              <User size={16} />
            </div>

            <div className="hidden md:block">
              <p className="font-semibold text-sm">
                Kalyan Reddy
              </p>

              <p className="text-xs text-gray-500">
                Farm Owner
              </p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;