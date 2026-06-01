import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { MapPin, Navigation, StopCircle, Bus, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function DriverMode() {
  const { user, userData } = useAuth();
  const navigate = useNavigate();
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [busNumber, setBusNumber] = useState('');
  const [currentLocation, setCurrentLocation] = useState<GeolocationCoordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const watchId = useRef<number | null>(null);

  const isDriver = userData?.role === 'driver';

  useEffect(() => {
    if (user && !isDriver) {
      navigate("/");
    }
  }, [user, isDriver, navigate]);

  useEffect(() => {
    return () => {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current);
        stopBroadcasting();
      }
    };
  }, []);

  if (!isDriver) return null;

  const startBroadcasting = async () => {
    if (!busNumber.trim()) {
      setError('Please enter a bus number');
      return;
    }

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setError(null);
    setIsBroadcasting(true);

    watchId.current = navigator.geolocation.watchPosition(
      async (position) => {
        setCurrentLocation(position.coords);
        try {
          await setDoc(doc(db, 'active_buses', user!.uid), {
            busNumber: busNumber.toUpperCase(),
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            driverId: user!.uid,
            updatedAt: serverTimestamp()
          });
        } catch (err) {
          console.error('Error broadcasting location:', err);
          setError('Failed to broadcast location. Check your permissions.');
        }
      },
      (err) => {
        console.error('Geolocation error:', err);
        setError(`Location error: ${err.message}`);
        setIsBroadcasting(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  };

  const stopBroadcasting = async () => {
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
    
    setIsBroadcasting(false);
    setCurrentLocation(null);

    if (user) {
      try {
        await deleteDoc(doc(db, 'active_buses', user.uid));
      } catch (err) {
        console.error('Error stopping broadcast:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-4">
            <Bus size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Driver Mode</h1>
          <p className="mt-2 text-gray-600">Simulate bus GPS by sharing your device location</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-start gap-3"
            >
              <AlertTriangle className="shrink-0 mt-0.5" size={18} />
              <p className="text-sm">{error}</p>
            </motion.div>
          )}

          <div className="space-y-6">
            <div>
              <label htmlFor="busNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Bus Number / Route ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Navigation size={18} />
                </div>
                <input
                  type="text"
                  id="busNumber"
                  value={busNumber}
                  onChange={(e) => setBusNumber(e.target.value)}
                  disabled={isBroadcasting}
                  placeholder="e.g. 151, 401D"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                />
              </div>
            </div>

            {isBroadcasting ? (
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-4 flex items-center justify-between border border-green-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-green-800">Broadcasting Live</span>
                  </div>
                  <span className="text-xs text-green-600 font-mono">
                    {currentLocation?.latitude.toFixed(5)}, {currentLocation?.longitude.toFixed(5)}
                  </span>
                </div>

                <div className="text-center py-4">
                  <p className="text-sm text-gray-500 italic">Keep this tab open for continuous tracking</p>
                </div>

                <button
                  onClick={stopBroadcasting}
                  className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all active:scale-95"
                >
                  <StopCircle size={24} />
                  Stop Broadcasting
                </button>
              </div>
            ) : (
              <button
                onClick={startBroadcasting}
                className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all active:scale-95"
              >
                <MapPin size={24} />
                Start My Trip
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h3 className="text-sm font-bold text-blue-900 mb-1 flex items-center gap-2">
            <AlertTriangle size={16} /> How it works
          </h3>
          <p className="text-xs text-blue-700 leading-relaxed">
            When you start broadcasting, your phone's current coordinates are sent to our live map every few seconds. 
            Others will be able to see "Bus {busNumber || '...'}" moving on the map in real-time.
          </p>
        </div>
      </div>
    </div>
  );
}
