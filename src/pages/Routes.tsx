import { useState, useEffect } from "react";
import { Search, MapPin, ChevronRight, Bus, X, ArrowRight, Navigation, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BUS_ROUTES, RouteDetail } from "../data/schedules";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { db } from "../lib/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

// Helper to fix map scale in modal
function MapResizer() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 300);
  }, [map]);
  return null;
}

// Custom icons
const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/3448/3448339.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [1, -34],
});

const userIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div class="relative flex items-center justify-center">
          <div class="absolute w-6 h-6 bg-blue-500 rounded-full opacity-30 animate-pulse"></div>
          <div class="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-md"></div>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function Routes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<RouteDetail | null>(null);
  const [activeBusesOnRoute, setActiveBusesOnRoute] = useState<any[]>([]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition((position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
      });
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  useEffect(() => {
    if (!selectedRoute) {
      setActiveBusesOnRoute([]);
      return;
    }

    const q = query(
      collection(db, "active_buses"), 
      where("busNumber", "==", selectedRoute.route)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setActiveBusesOnRoute(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [selectedRoute]);

  const filteredRoutes = BUS_ROUTES.filter(route => 
    route.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.route.includes(searchTerm) ||
    route.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-12 md:py-20 min-h-screen bg-amts-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8 md:mb-12 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl sm:text-5xl font-black text-gray-900 mb-4 tracking-tighter uppercase"
          >
            Route <span className="text-amts-primary italic">Radar</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 font-medium max-w-lg mx-auto md:mx-0"
          >
            Navigate Ahmedabad effortlessly. Explore real-time route details and schedule integrations.
          </motion.p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-10 group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none transition-transform group-focus-within:scale-110">
            <Search className="text-amts-primary" size={22} />
          </div>
          <input 
            type="text" 
            placeholder="Search destination or route..."
            className="w-full pl-16 pr-8 py-5 sm:py-6 rounded-[2rem] bg-white border-2 border-transparent focus:border-amts-primary/20 outline-none shadow-xl shadow-amts-primary/5 focus:shadow-amts-primary/10 ring-0 focus:ring-4 focus:ring-amts-primary/5 transition-all text-base sm:text-lg font-bold placeholder:text-gray-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Routes List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredRoutes.map((route, idx) => (
            <motion.div
              key={route.route}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-lg hover:shadow-2xl transition-all group border border-gray-100 flex flex-col active:scale-[0.98]"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="px-5 py-2 bg-gray-900 text-white rounded-2xl font-black text-xs tracking-widest uppercase italic">
                  RT {route.route}
                </div>
                <div className="flex items-center gap-1.5 bg-green-50 text-green-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border border-green-100">
                  <Bus size={12} />
                  {route.frequency.peak}
                </div>
              </div>

              <div className="space-y-3 mb-8 flex-1">
                <div className="flex items-center gap-4 group/item">
                  <div className="w-4 h-4 rounded-full border-4 border-white bg-amts-secondary shadow-lg shadow-amts-secondary/40 shrink-0" />
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest leading-none">Starting from</span>
                    <h4 className="font-black text-gray-900 text-lg leading-tight uppercase truncate max-w-[200px]">{route.origin}</h4>
                  </div>
                </div>
                <div className="ml-[7px] w-0.5 h-6 border-l-2 border-dashed border-gray-100" />
                <div className="flex items-center gap-4 group/item">
                  <div className="w-4 h-4 rounded-full border-4 border-white bg-amts-primary shadow-lg shadow-amts-primary/40 shrink-0" />
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest leading-none">Terminating at</span>
                    <h4 className="font-black text-gray-900 text-lg leading-tight uppercase truncate max-w-[200px]">{route.destination}</h4>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">
                      <Bus size={12} />
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setSelectedRoute(route)}
                  className="px-6 py-3 bg-gray-900 text-white rounded-[1.25rem] font-black text-[11px] uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-gray-200 active:scale-90"
                >
                  Explore Stops
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredRoutes.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 text-gray-300 font-display text-2xl font-bold">
            No routes found Matching your search.
          </div>
        )}
      </div>

      {/* View Stops Modal */}
      <AnimatePresence>
        {selectedRoute && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoute(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-8 pb-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amts-primary rounded-xl sm:rounded-[1.5rem] flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-xl shadow-amts-primary/20 shrink-0">
                    {selectedRoute.route}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">{selectedRoute.origin}</h3>
                    <div className="flex items-center gap-2 text-amts-primary">
                      <ArrowRight size={14} />
                      <span className="font-bold text-[10px] sm:text-sm tracking-wide uppercase">{selectedRoute.destination}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedRoute(null)}
                  className="p-2 sm:p-3 bg-gray-50 text-gray-400 rounded-full hover:bg-red-50 hover:text-red-500 transition-all shadow-sm"
                >
                  <X size={20} sm:size={24} />
                </button>
              </div>

              {/* Modal Content - Stops List & Map */}
              <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 overflow-y-auto p-5 sm:p-8 bg-gray-50/50">
                  {selectedRoute.stops && selectedRoute.stops.length > 0 ? (
                    <div className="relative pl-10">
                      {/* Visual Path Line */}
                      <div className="absolute left-[1.125rem] top-4 bottom-4 w-1 bg-gradient-to-b from-amts-primary via-amts-secondary to-amts-primary rounded-full opacity-10" />
                      
                      <div className="space-y-4">
                        {selectedRoute.stops.map((stop, sIdx) => {
                          const isStart = sIdx === 0;
                          const isEnd = sIdx === (selectedRoute.stops?.length || 0) - 1;
                          
                          return (
                            <motion.div 
                              key={sIdx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: sIdx * 0.03 }}
                              className="relative flex items-center gap-5 group"
                            >
                              <div className={`absolute -left-[2.1rem] w-6 h-6 rounded-full border-4 border-white shadow-lg z-10 transition-transform group-hover:scale-125 ${
                                isStart ? "bg-green-500 ring-4 ring-green-500/10" : isEnd ? "bg-amts-primary ring-4 ring-amts-primary/10" : "bg-white border-gray-100"
                              }`} />
                              <div className={`flex-1 p-5 bg-white rounded-2xl border shadow-sm transition-all group-hover:border-amts-primary/30 ${
                                isStart || isEnd ? "border-amts-primary/10 ring-8 ring-amts-primary/5" : "border-gray-100"
                              }`}>
                                <div className="flex items-center justify-between">
                                  <span className={`font-black text-xs sm:text-sm tracking-tight uppercase ${isStart || isEnd ? "text-gray-900" : "text-gray-600"}`}>
                                    {stop}
                                  </span>
                                  <div className="w-6 h-6 rounded-lg bg-gray-50 flex items-center justify-center">
                                    <span className="text-[10px] font-black text-gray-300">
                                      {sIdx + 1}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Clock className="text-gray-200" size={32} />
                      </div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-relaxed px-10">
                        Stop coordinates for this route are being synchronized.
                      </p>
                    </div>
                  )}
                </div>

                {/* Earlier Map Holder Re-Integrated */}
                <div className="w-full md:w-1/2 bg-gray-100 relative h-64 md:h-auto border-t md:border-t-0 md:border-l border-gray-100">
                  <MapContainer
                    center={[23.0225, 72.5714]}
                    zoom={12}
                    zoomControl={false}
                    className="h-full w-full"
                  >
                    <MapResizer />
                    <TileLayer
                      attribution='&copy; Google Maps'
                      url="https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                      subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
                    />
                    
                    {userLocation && (
                      <Marker position={userLocation} icon={userIcon}>
                        <Popup className="custom-popup">
                          <div className="text-center py-1">
                            <div className="font-bold text-blue-600 italic uppercase text-[10px] tracking-widest">You are here</div>
                          </div>
                        </Popup>
                      </Marker>
                    )}

                    {activeBusesOnRoute.map((bus) => (
                      <Marker 
                        key={bus.id} 
                        position={[bus.lat, bus.lng]} 
                        icon={busIcon}
                      >
                        <Popup className="custom-popup">
                          <div className="p-3 text-center">
                            <div className="font-black text-gray-900 uppercase tracking-tighter">Live Unit {bus.busNumber}</div>
                            <div className="text-[10px] text-green-600 font-black uppercase tracking-widest italic mt-1">Intercept Signal</div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                  
                  <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
                    {activeBusesOnRoute.length > 0 && (
                      <div className="bg-gray-900 px-4 py-2 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 backdrop-blur-md">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">
                          {activeBusesOnRoute.length} Live Targets
                        </span>
                      </div>
                    )}
                  </div>

                  {activeBusesOnRoute.length === 0 && (
                    <div className="absolute inset-x-4 bottom-4 z-[1000] pointer-events-none">
                      <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 text-center">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-relaxed">
                          Searching for active units on this route...
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-8 bg-white border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-amts-primary/5 rounded-xl text-amts-primary">
                    <Bus size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-none mb-1">Peak Frequency</div>
                    <div className="font-bold text-gray-900">{selectedRoute.frequency.peak}</div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedRoute(null)}
                  className="px-8 py-3 bg-amts-primary text-white rounded-2xl font-black text-sm tracking-wider hover:bg-amts-primary/90 transition-all shadow-lg shadow-amts-primary/20"
                >
                  GOT IT
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
