

import API from "../api/api";
import { useState } from "react";
import {
  ShieldCheck,
  LayoutGrid,
  ClipboardList,
  PencilLine,
  Search,
  Palette,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await API.post("/login", { email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <ClipboardList className="text-blue-600" />,
      bg: "bg-blue-100",
      title: "Smart Task Creation",
      desc: "Set titles, due dates, and priority levels effortlessly.",
    },
    {
      icon: <LayoutGrid className="text-purple-600" />,
      bg: "bg-purple-100",
      title: "Paginated Dashboard",
      desc: "Stay organized with a clean, real-time updated task list.",
    },
    {
      icon: <Search className="text-amber-600" />,
      bg: "bg-amber-100",
      title: "Deep Insights",
      desc: "View detailed task progress and metadata on a single click.",
    },
    {
      icon: <PencilLine className="text-emerald-600" />,
      bg: "bg-emerald-100",
      title: "Easy Management",
      desc: "Quickly edit status, update deadlines, and track changes.",
    },
    {
      icon: <ShieldCheck className="text-rose-600" />,
      bg: "bg-rose-100",
      title: "Secure Access",
      desc: "User-based task assignment with encrypted authentication.",
    },
    {
      icon: <Palette className="text-indigo-600" />,
      bg: "bg-indigo-100",
      title: "Visual Tracking",
      desc: "Color-coded priority lists for instant recognition.",
    },
  ];


  const navigate= useNavigate()
  const handleNavigate = ()=>{
    navigate("/register")
  }

  return (
    <div className="min-h-screen flex font-sans antialiased text-slate-900">
     
      <div className="hidden lg:flex w-7/12 bg-[#94c635] relative overflow-hidden flex-col justify-center px-16 py-12">
       
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className="mb-10">
            <h1 className="text-7xl font-bold text-white tracking-tight mb-4 drop-shadow-sm">
              Magnet Brains
            </h1>
            <div className="h-1.5 w-24 bg-white/40 rounded-full mb-6"></div>
            <h2 className="text-2xl font-medium text-white/90">
              The ultimate <span className="font-semibold border-b-2 border-white/50">Task Manager</span> for elite teams.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-8 max-w-2xl">
            {features.map((f, i) => (
              <div key={i} className="group flex flex-col gap-3 p-4 rounded-2xl transition-all duration-300">
                <div className={`${f.bg} w-12 h-12 rounded-xl flex items-center justify-center  transition-transform `}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight">{f.title}</h3>
                  <p className="text-white/80 text-sm mt-1">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="w-full lg:w-6/12 bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-10 lg:p-12 rounded-3xl  shadow-[0_20px_50px_rgba(0,0,0,0.05)] w-full max-w-lg border border-slate-100">
          
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-[#94c635] mb-3">
              Welcome Back
            </h2>
            <p className="text-slate-500 font-medium">
              Enter your credentials to access your workspace.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-orange-50 border-l-4 border-orange-500 text-orange-700 text-sm flex items-center animate-shake">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="user@gmail.com"
                onChange={e => setEmail(e.target.value)}
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#94c635]/20 focus:border-[#94c635] transition-all"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="text-sm font-bold text-slate-700">
                  Password
                </label>
                <span className="text-xs font-semibold text-[#94c635] cursor-pointer hover:underline">
                    Forgot Password?
                </span>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                onChange={e => setPassword(e.target.value)}
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#94c635]/20 focus:border-[#94c635] transition-all"
              />
            </div>

            <button
              onClick={login}
              disabled={loading}
              className="group relative w-full cursor-pointer bg-[#94c635] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-[#94c635]/30 hover:bg-[#83b12e] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2 overflow-hidden"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 cursor-pointer border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 cursor-pointer h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>

          <div className="mt-10 text-center">
            <p className="text-slate-500 font-medium">
              New to Magnet Brains?{" "}
              <button onClick={handleNavigate} className=" cursor-pointer text-[#94c635] cursor-pointer font-bold hover:underline underline-offset-4 decoration-2">
                Create an account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}