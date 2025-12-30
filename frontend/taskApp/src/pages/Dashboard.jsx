
import { getUserRole } from "../helper/getUserRole";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useEffect, useState } from "react";
import API from "../api/api";
import { LayoutDashboard, CheckCircle2, Clock, LogOut, User } from "lucide-react";

export default function Dashboard() {
  const role = getUserRole();
  const [totalTasks, setTotalTasks] = useState(0);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const url = role === "admin" ? "/admin/tasks" : "/tasks";
        const res = await API.get(url);
        setTotalTasks(res.data.length);
      } catch (error) {
        console.error("Error fetching tasks", error);
      }
    };

    fetchTasks();
  }, [role]);

  return (
    <div className="min-h-screen bg-slate-200 flex">
     
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-8">  
          <h1 className="text-2xl font-bold text-[#94c635]">Magnet Brains</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 bg-[#94c635]/10 text-[#94c635] rounded-xl font-bold">
             <CheckCircle2 size={20} /> My Tasks
          </div>
          
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button onClick={logout} className="flex cursor-pointer items-center gap-3 px-4 py-3 w-full text-rose-500 hover:bg-rose-50 rounded-xl transition-all font-semibold">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

     
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Manage your daily goals and priorities</h2>
            {/* <p className="text-slate-500 font-medium">Manage your daily goals and priorities</p> */}
          </div>
          <div className="flex justify-center items-center gap-4">
             
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
  Total Tasks
</p>
<p className="text-2xl font-extrabold text-slate-800">
  {totalTasks}
</p>

          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
       
          <div className="xl:col-span-4">
    <TaskForm isAdmin={role === "admin"} />
  </div>

        
          <div className="xl:col-span-8">
    <TaskList isAdmin={role === "admin"} />
  </div>

        </div>
      </main>
    </div>
  );
}