import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Clock, Download, MapPin, Bus, Search, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BUS_ROUTES, TERMINALS } from "../data/schedules";
import { generateSchedulesPDF } from "../utils/pdfGenerator";

export default function Schedules() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTerminal, setSelectedTerminal] = useState("All");
  const [expandedRoute, setExpandedRoute] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"timings" | "stops">("timings");

  const filteredRoutes = useMemo(() => {
    return BUS_ROUTES.filter(route => {
      const matchesSearch = route.route.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          route.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTerminal = selectedTerminal === "All" || 
                             route.origin === selectedTerminal || 
                             route.destination === selectedTerminal;
      return matchesSearch && matchesTerminal;
    });
  }, [searchQuery, selectedTerminal]);

  const toggleRoute = (routeId: string, mode: "timings" | "stops" = "timings") => {
    if (expandedRoute === routeId && viewMode === mode) {
      setExpandedRoute(null);
    } else {
      setExpandedRoute(routeId);
      setViewMode(mode);
    }
  };

  return (
    <div className="py-12 md:py-20 min-h-screen bg-amts-bg">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-8 text-center md:text-left">
          <div className="max-w-2xl px-2">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl sm:text-5xl font-black text-gray-900 mb-6 tracking-tighter uppercase"
            >
              CITY BUS <span className="text-amts-primary italic">SCHEDULES</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-base sm:text-lg leading-relaxed font-medium"
            >
              Access accurate, real-time-verified timings for all AMTS city bus routes. 
              Search by route number, origin, or destination.
            </motion.p>
          </div>
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={generateSchedulesPDF}
            className="flex items-center justify-center gap-3 px-8 py-5 bg-gray-900 text-white rounded-2xl font-black text-xs tracking-widest hover:bg-black transition-all shadow-xl shadow-gray-200 active:scale-95 group"
          >
            <Download size={20} className="group-hover:scale-110 transition-transform" /> 
            FULL PDF TIMETABLE
          </motion.button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-5 sm:p-8 rounded-[2.5rem] shadow-2xl shadow-amts-primary/5 border border-gray-100 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-2 relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-amts-primary transition-colors" size={22} />
              <input 
                type="text" 
                placeholder="Search Bus No. or Route Name..." 
                className="w-full pl-14 pr-8 py-4 sm:py-5 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white transition-all rounded-2xl outline-none font-bold text-gray-700 text-sm sm:text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="relative group">
              <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-amts-primary transition-colors" size={22} />
              <select 
                className="w-full pl-14 pr-10 py-4 sm:py-5 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white transition-all rounded-2xl outline-none font-bold text-gray-700 appearance-none cursor-pointer text-sm sm:text-base"
                value={selectedTerminal}
                onChange={(e) => setSelectedTerminal(e.target.value)}
              >
                <option value="All">All Terminals</option>
                {TERMINALS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredRoutes.map((item, idx) => (
              <motion.div
                key={item.route}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05 }}
                className={`bg-white rounded-[2.5rem] overflow-hidden shadow-lg border transition-all active:scale-[0.99] ${
                  expandedRoute === item.route ? 'border-amts-primary ring-4 ring-amts-primary/5' : 'border-gray-100'
                }`}
              >
                <div 
                  className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer"
                  onClick={() => toggleRoute(item.route, viewMode)}
                >
                  <div className="flex items-center gap-5 sm:gap-6">
                    <div className={`p-4 sm:p-5 rounded-[1.5rem] transition-colors shadow-inner ${
                      expandedRoute === item.route ? 'bg-amts-primary text-white' : 'bg-gray-50 text-gray-400'
                    }`}>
                      <Bus size={32} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center flex-wrap gap-2 mb-1">
                        <span className="bg-gray-900 text-white px-3 py-1 rounded-lg text-[10px] font-black tracking-widest leading-none uppercase">RT {item.route}</span>
                        {item.timings.length > 30 && (
                          <span className="bg-green-50 text-green-600 px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-green-100 animate-pulse">Frequent</span>
                        )}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-black text-gray-900 uppercase leading-tight tracking-tight">{item.name}</h3>
                      <div className="flex items-center gap-2 text-gray-400 text-xs mt-1 font-bold">
                        <span className="truncate">{item.origin}</span>
                        <ArrowRight size={12} className="shrink-0" />
                        <span className="truncate">{item.destination}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6 lg:border-l lg:border-gray-100 lg:pl-12" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-gray-50 rounded-xl text-gray-400"><Clock size={20} /></div>
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-0.5">Hours</div>
                        <div className="font-bold text-gray-700 text-sm">{item.firstBus} - {item.lastBus}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => toggleRoute(item.route, "stops")}
                        className={`px-6 py-3.5 rounded-xl font-black text-[11px] tracking-widest uppercase transition-all flex items-center gap-2 ${
                          expandedRoute === item.route && viewMode === "stops"
                          ? "bg-amts-primary text-white shadow-lg shadow-amts-primary/20"
                          : "bg-gray-900 text-white shadow-md active:scale-95"
                        }`}
                      >
                        <MapPin size={16} />
                        STOPS
                      </button>
                      <button 
                         onClick={() => toggleRoute(item.route, "timings")}
                         className={`p-3.5 rounded-full transition-all border-2 ${
                           expandedRoute === item.route && viewMode === "timings"
                           ? "bg-amts-primary border-amts-primary text-white"
                           : "bg-white border-gray-100 text-gray-400 active:scale-95 shadow-sm"
                         }`}
                      >
                        {expandedRoute === item.route && viewMode === "timings" ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedRoute === item.route && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-gray-50/50 border-t border-gray-100"
                    >
                      <div className="p-6 sm:p-10">
                        {viewMode === "timings" ? (
                          <>
                            <div className="flex items-center justify-between mb-8">
                              <h4 className="font-display text-lg font-black text-gray-900 flex items-center gap-3 uppercase">
                                <Clock className="text-amts-primary" size={22} />
                                Full Timetable
                              </h4>
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.timings.length} DEPARTURES</span>
                            </div>
                            
                            <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                              {item.timings.map((time, tIdx) => (
                                <div 
                                  key={tIdx}
                                  className="bg-white py-3 px-1 rounded-xl border border-gray-100 shadow-sm flex items-center justify-center font-black text-xs text-gray-700 hover:border-amts-primary/30 transition-all cursor-default"
                                >
                                  {time}
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center justify-between mb-8">
                              <h4 className="font-display text-lg font-black text-gray-900 flex items-center gap-3 uppercase">
                                <MapPin className="text-amts-primary" size={22} />
                                Transit Path
                              </h4>
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.stops?.length || 0} BUS STOPS</span>
                            </div>

                            <div className="relative pl-10 pt-2">
                              {/* Connector Line */}
                              <div className="absolute left-[1.15rem] top-4 bottom-4 w-1 bg-gradient-to-b from-amts-primary to-amts-secondary rounded-full opacity-10"></div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                {item.stops?.map((stop, sIdx) => (
                                  <div key={sIdx} className="relative flex items-center gap-5 group">
                                    <div className={`absolute -left-[2.1rem] w-6 h-6 rounded-full border-4 border-white shadow-lg z-10 transition-transform group-hover:scale-125 ${
                                      sIdx === 0 ? "bg-green-500 ring-4 ring-green-500/10" : sIdx === (item.stops?.length || 0) - 1 ? "bg-amts-primary ring-4 ring-amts-primary/10" : "bg-white border-gray-100"
                                    }`}></div>
                                    <div className="bg-white py-4 px-6 rounded-2xl border border-gray-50 flex-1 group-hover:border-amts-primary/30 transition-all font-black text-[11px] uppercase tracking-tighter text-gray-600 shadow-sm">
                                      <span className="text-[9px] text-gray-300 mr-4 tracking-normal">ST {String(sIdx + 1).padStart(2, '0')}</span>
                                      {stop}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredRoutes.length === 0 && (
            <div className="py-24 text-center">
              <div className="inline-flex p-10 bg-gray-50 rounded-[3rem] mb-6">
                <Search size={64} className="text-gray-200" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">No units detected</h3>
              <p className="text-gray-400 font-medium mt-2">Adjust your search parameters/terminal.</p>
            </div>
          )}
        </div>

        {/* Support Section */}
        <div className="mt-20 p-8 sm:p-12 bg-gray-900 rounded-[3rem] sm:rounded-[3.5rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amts-primary/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-center lg:text-left">
              <h3 className="text-3xl font-black text-white mb-4 leading-tight uppercase tracking-tighter italic">Route Assistance?</h3>
              <p className="text-gray-400 text-base sm:text-lg font-medium leading-relaxed">Our transit experts help you optimize your travel plan across Ahmedabad.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <Link to="/routes" className="bg-amts-primary text-white px-8 py-5 rounded-2xl font-black text-sm tracking-widest uppercase shadow-2xl hover:scale-105 active:scale-95 transition-all text-center">
                SMART ROUTE
              </Link>
              <Link to="/live" className="bg-white/10 text-white px-8 py-5 rounded-2xl font-black text-sm tracking-widest uppercase backdrop-blur-xl border border-white/10 hover:bg-white/20 active:scale-95 transition-all text-center">
                LIVE RADAR
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
