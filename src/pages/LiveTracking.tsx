import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { Bus, Search, Navigation, Info, X, Menu, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Custom Bus Icon
const busIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [1, -34],
});

// Custom User Icon (Blue Dot)
const userIcon = new L.DivIcon({
  className: 'custom-div-icon',
  html: `<div class="relative flex items-center justify-center">
          <div class="absolute w-6 h-6 bg-blue-500 rounded-full opacity-30 animate-pulse"></div>
          <div class="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-md"></div>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

interface ActiveBus {
  id: string;
  busNumber: string;
  lat: number;
  lng: number;
  updatedAt: any;
}

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
    // Force recalculate size after mount to fix "gray map" issue
    setTimeout(() => {
      map.invalidateSize();
    }, 200);
  }, [center, map]);
  return null;
}

export default function LiveTracking() {
  const [activeBuses, setActiveBuses] = useState<ActiveBus[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([23.0225, 72.5714]); // Ahmedabad
  const [selectedBus, setSelectedBus] = useState<ActiveBus | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'active_buses'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const buses: ActiveBus[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ActiveBus[];
      setActiveBuses(buses);
    });

    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition((position) => {
        const coords: [number, number] = [position.coords.latitude, position.coords.longitude];
        setUserLocation(coords);
      });
      return () => {
        unsubscribe();
        navigator.geolocation.clearWatch(watchId);
      };
    }

    return () => unsubscribe();
  }, []);

  const filteredBuses = activeBuses.filter(bus => 
    bus.busNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const focusOnBus = (bus: ActiveBus) => {
    setMapCenter([bus.lat, bus.lng]);
    setSelectedBus(bus);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-row overflow-hidden bg-gray-50 isolate">
      {/* Sidebar - List of buses */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="h-full bg-white border-r border-gray-200 flex flex-col z-20 shrink-0 relative overflow-hidden"
          >
            <div className="w-80 h-full flex flex-col">
              <div className="p-6 border-b border-gray-100 flex-shrink-0 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic">Live <span className="text-red-600">Radar</span></h2>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsSidebarOpen(false);
                    }}
                    className="p-3 -mr-2 hover:bg-gray-100 rounded-full transition-all active:scale-75 cursor-pointer relative z-[100]"
                    aria-label="Close"
                  >
                    <X size={24} className="text-gray-500" />
                  </button>
                </div>
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-500 transition-colors" size={18} />
                  <input
                    type="text"
                    placeholder="Search bus..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all font-bold"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar pb-10">
                {filteredBuses.length === 0 ? (
                  <div className="text-center py-20 px-4 bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-100 mx-2">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <Bus className="text-gray-200" size={32} />
                    </div>
                    <p className="font-black text-gray-900 leading-tight uppercase tracking-tighter text-sm">No live units found</p>
                    <p className="text-[10px] text-gray-500 mt-1 font-bold uppercase tracking-widest">Adjust search or route</p>
                  </div>
                ) : (
                  filteredBuses.map((bus) => (
                    <motion.div
                      key={bus.id}
                      layout
                      className={`group p-4 rounded-3xl transition-all border-2 active:scale-[0.98] ${
                        selectedBus?.id === bus.id 
                          ? 'bg-white border-red-500 shadow-xl shadow-red-100' 
                          : 'bg-white border-transparent hover:border-gray-100 shadow-sm hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                          selectedBus?.id === bus.id ? 'bg-red-600 text-white scale-110 animate-pulse' : 'bg-gray-50 text-gray-400 group-hover:bg-red-50 group-hover:text-red-500'
                        }`}>
                          <Bus size={24} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-black text-gray-900 truncate tracking-tight text-lg uppercase leading-none">BUS {bus.busNumber}</h3>
                          <div className="flex items-center gap-1.5 mt-1">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] font-black text-green-600 uppercase tracking-widest italic">Live Tracking</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => focusOnBus(bus)}
                          className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md ${
                            selectedBus?.id === bus.id 
                              ? 'bg-red-600 text-white shadow-red-200' 
                              : 'bg-gray-900 text-white hover:bg-black'
                          }`}
                        >
                          {selectedBus?.id === bus.id ? 'Viewing' : 'Pin On Map'}
                        </button>
                        <button
                          onClick={() => window.open(`https://www.google.com/maps?q=${bus.lat},${bus.lng}`)}
                          className="w-12 h-12 bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-red-600 rounded-xl transition-all flex items-center justify-center border border-gray-100 active:scale-90"
                        >
                          <MapPin size={20} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Container */}
      <div className="flex-1 relative">
        <motion.button
          initial={false}
          animate={{ 
            x: isSidebarOpen ? -100 : 0, 
            opacity: isSidebarOpen ? 0 : 1,
            scale: isSidebarOpen ? 0.8 : 1,
            pointerEvents: isSidebarOpen ? 'none' : 'auto'
          }}
          onClick={() => setIsSidebarOpen(true)}
          className="absolute top-4 left-4 z-[1000] bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 text-gray-900 font-black flex items-center gap-2 hover:bg-gray-50 transition-colors uppercase text-xs tracking-tighter"
        >
          <div className="relative">
            <Menu size={20} className="text-red-600" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white animate-pulse" />
          </div>
          <span>Active Buses</span>
        </motion.button>

        <MapContainer
          center={mapCenter}
          zoom={13}
          zoomControl={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; Google Maps'
            url="https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
            subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
          />
          
          <MapUpdater center={mapCenter} />

          {/* User Location */}
          {userLocation && (
            <Marker position={userLocation} icon={userIcon}>
              <Popup className="custom-popup">
                <div className="text-center py-1">
                  <div className="font-bold text-blue-600">Your Location</div>
                  <div className="text-[10px] text-gray-500">Wait for bus here</div>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Bus Markers */}
          {filteredBuses.map((bus) => (
            <Marker 
              key={bus.id} 
              position={[bus.lat, bus.lng]} 
              icon={busIcon}
              eventHandlers={{
                click: () => setSelectedBus(bus),
              }}
            >
              <Popup className="custom-popup">
                <div className="p-2 min-w-[160px]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white">
                      <Bus size={18} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Bus {bus.busNumber}</div>
                      <div className="text-[10px] text-green-600 font-bold uppercase">Live Tracking</div>
                    </div>
                  </div>
                  <button 
                    className="w-full bg-gray-900 text-white py-2 rounded-lg text-xs font-bold hover:bg-black transition-colors"
                    onClick={() => window.open(`https://www.google.com/maps?q=${bus.lat},${bus.lng}`)}
                  >
                    Get Directions
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Floating Controls */}
        <div className="absolute right-4 top-4 z-[1000] flex flex-col gap-2">
          {userLocation && (
            <button 
              onClick={() => setMapCenter(userLocation)}
              className="bg-white p-3 rounded-2xl shadow-xl border border-gray-200 text-blue-600 hover:bg-gray-50 transition-colors"
              title="My Location"
            >
              <MapPin size={24} />
            </button>
          )}
        </div>

        {/* Info Legend (Desktop) */}
        <div className="hidden sm:block absolute bottom-4 right-4 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-gray-200">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-600 border-2 border-white shadow-sm" />
              <span className="text-xs font-bold text-gray-700">Active AMTS Bus</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm" />
              <span className="text-xs font-bold text-gray-700">Your Position</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
