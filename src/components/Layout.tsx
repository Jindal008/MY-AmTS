import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bus, MapPin, Clock, Info, Bell, MessageSquare, HelpCircle, Menu, X, Landmark, LogOut, User, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { auth } from "../lib/firebase";

const NAV_ITEMS = [
  { name: "Home", path: "/", icon: Bus },
  { name: "Routes", path: "/routes", icon: MapPin },
  { name: "Schedules", path: "/schedules", icon: Clock },
  { name: "Schemes", path: "/schemes", icon: Landmark },
  { name: "Live Tracking", path: "/live", icon: Bus },
  { name: "Alerts", path: "/alerts", icon: Bell },
  { name: "Feedback", path: "/feedback", icon: MessageSquare },
  { name: "FAQ", path: "/faq", icon: HelpCircle },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, userData } = useAuth();
  
  const isAdmin = user?.email === "admin@amts.guj" || user?.email === "hetpatel10032006@gmail.com";
  const isDriver = userData?.role === "driver";

  const items = NAV_ITEMS;

  let finalItems = [...items];
  
  if (isDriver) {
    finalItems.push({ name: "Driver Mode", path: "/driver", icon: Navigation });
  }
  
  if (isAdmin) {
    finalItems.push({ name: "Dashboard", path: "/admin", icon: User });
  }

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-amts-primary/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-amts-primary rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Bus className="text-white" size={28} />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-tighter text-amts-primary leading-none">My AMTS</span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-amts-secondary">Make Travel Easy</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {finalItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.path
                    ? "bg-amts-primary text-white shadow-lg shadow-amts-primary/20"
                    : "text-gray-600 hover:bg-amts-primary/10 hover:text-amts-primary"
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            <div className="ml-4 pl-4 border-l border-gray-100 flex items-center gap-4">
              {user ? (
                <>
                  <div className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-amts-primary/10 flex items-center justify-center text-amts-primary group-hover:bg-amts-primary group-hover:text-white transition-colors uppercase font-black text-xs">
                      {userData?.fullName?.charAt(0) || user.email?.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-gray-700 hidden xl:inline">{userData?.fullName?.split(' ')[0] || 'User'}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-gray-400 hover:text-amts-primary transition-colors hover:bg-amts-primary/5 rounded-lg"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <Link 
                  to="/auth"
                  className="px-6 py-2 bg-amts-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-amts-primary/20 hover:scale-105 transition-transform active:scale-95"
                >
                  SIGN IN
                </Link>
              )}
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-amts-primary"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-amts-primary/10 overflow-hidden"
            >
              <div className="flex flex-col p-4 gap-2">
                {finalItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      location.pathname === item.path
                        ? "bg-amts-primary text-white"
                        : "text-gray-600 hover:bg-amts-primary/5"
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}

                <div className="mt-4 pt-4 border-t border-gray-100">
                  {user ? (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3 p-3">
                        <div className="w-10 h-10 rounded-full bg-amts-primary/10 flex items-center justify-center text-amts-primary font-black uppercase">
                          {userData?.fullName?.charAt(0) || user.email?.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900">{userData?.fullName || 'User'}</span>
                          <span className="text-xs text-gray-500 truncate max-w-[200px]">{user.email}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full"
                      >
                        <LogOut size={20} />
                        <span className="font-bold">Logout</span>
                      </button>
                    </div>
                  ) : (
                    <Link 
                      to="/auth"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-center gap-2 p-4 bg-amts-primary text-white rounded-xl font-bold shadow-lg shadow-amts-primary/20"
                    >
                      SIGN IN
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 lg:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 h-20 flex items-center justify-around z-50 rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        {[
          { name: "Live", path: "/live", icon: Bus },
          { name: "Routes", path: "/routes", icon: MapPin },
          { name: "Home", path: "/", icon: Landmark },
          { name: "Schedules", path: "/schedules", icon: Clock },
          { name: "Alerts", path: "/alerts", icon: Bell },
        ].map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          const isHome = item.path === "/";

          if (isHome) {
            return (
              <Link
                key={index}
                to="/"
                className="relative -top-8 w-16 h-16 bg-amts-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-amts-primary/40 border-4 border-white"
              >
                <Landmark size={28} />
              </Link>
            );
          }

          return (
            <Link
              key={index}
              to={item.path}
              className={`flex flex-col items-center gap-1 p-2 transition-colors ${
                isActive ? "text-amts-primary" : "text-gray-400"
              }`}
            >
              <Icon size={24} className={isActive ? "animate-bounce" : ""} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <footer className="bg-amts-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Bus className="text-white" size={32} />
              <span className="font-display font-bold text-2xl tracking-tighter">My AMTS</span>
            </div>
            <p className="text-white/80 leading-relaxed italic">
              Empowering Ahmedabad with efficient, reliable, and modern city bus transportation.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-widest underline decoration-white/20 underline-offset-8">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.slice(0, 4).map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="text-white/80 hover:text-white transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-white/40 rounded-full" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-widest underline decoration-white/20 underline-offset-8">Contact Us</h4>
            <div className="space-y-4 text-white/80">
              <p>📍 AMTS Headquarters, Jamalpur, Ahmedabad</p>
              <p>📞 Helpline: 1800-XXX-XXXX</p>
              <p>✉️ feedback@amts.co.in</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          © 2026 My AMTS. All rights reserved. Built for Ahmedabad.
        </div>
      </footer>
    </div>
  );
}
