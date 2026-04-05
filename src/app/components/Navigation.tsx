import { useNavigate, useLocation } from "react-router";
import { Shield } from "lucide-react";

export function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/guidance") {
      return location.pathname.startsWith("/guidance");
    }
    if (path === "/learning") {
      return location.pathname.startsWith("/learning");
    }
    return location.pathname === path;
  };

  return (
    <header className="backdrop-blur-md bg-transparent border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-5">
        <div className="flex items-center justify-between">
          {/* Logo - Clickable to home */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center shadow-md">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-slate-800">AskVigil</span>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate("/")}
              className={`transition-colors ${
                isActive("/")
                  ? "text-slate-900 font-semibold"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigate("/guidance")}
              className={`transition-colors ${
                isActive("/guidance")
                  ? "text-slate-900 font-semibold"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Guidance
            </button>
            <button
              onClick={() => navigate("/learning")}
              className={`transition-colors ${
                isActive("/learning")
                  ? "text-slate-900 font-semibold"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Learning
            </button>
            <button
              onClick={() => navigate("/quiz")}
              className={`transition-colors ${
                isActive("/quiz")
                  ? "text-slate-900 font-semibold"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Quiz
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}