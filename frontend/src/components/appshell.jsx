import { useState } from "react";

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full">
      <div className="w-64 bg-green-700 text-white">
        Sidebar
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-16 border-b flex items-center px-6">
          Navbar
        </div>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            {children}
          </div>
        </main>

        <footer className="border-t px-6 py-6 text-center">
          © 2026 FarmMind AI
        </footer>
      </div>
    </div>
  );
}