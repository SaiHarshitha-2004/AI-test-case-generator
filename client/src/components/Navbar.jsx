import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BrainCircuit, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white shadow-xl py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/30">
          <BrainCircuit className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">NexusQA AI</span>
      </Link>
      
      <div>
        {user ? (
          <div className="flex items-center gap-6">
            <span className="text-slate-300 font-medium">Welcome, {user.name}</span>
            <button 
              onClick={logout}
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors px-3 py-2 rounded-md hover:bg-slate-800"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-4">
            <Link to="/login" className="text-slate-300 hover:text-white font-medium px-4 py-2 transition-colors">Login</Link>
            <Link to="/register" className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2 rounded-lg shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5">Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
