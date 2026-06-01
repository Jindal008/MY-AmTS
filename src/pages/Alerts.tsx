import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Bell, Info, Clock, X, Check, Loader2 } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import { doc, setDoc, updateDoc, arrayUnion, arrayRemove, collection, onSnapshot, query, orderBy, limit } from "firebase/firestore";
import { db } from "../lib/firebase";
import { NotificationService } from "../services/notificationService";

const ALERTS = [
  { id: 1, type: "major", category: "diversion", title: "Route 101 Diversion", bus: "101", time: "2 hours ago", desc: "Due to road maintenance at SG Highway, Route 101 will follow an alternative path via Iskon Flyover until 6 PM today." },
  { id: 2, type: "minor", category: "delay", title: "Slight Delay on Route 202", bus: "202", time: "15 mins ago", desc: "Heavy traffic at Kalupur station is causing 10-15 min delays. We apologize for the inconvenience." },
  { id: 3, type: "info", category: "system", title: "New Janmitra Counters", bus: "ALL", time: "1 day ago", desc: "Two new Janmitra Recharge counters are now open at Maninagar and Vastrapur bus terminals." },
  { id: 4, type: "major", category: "weather", title: "Monsoon Precautions", bus: "ALL", time: "5 hours ago", desc: "Bus services may be affected by heavy waterlogging in low-lying areas. Check live tracking before planning your journey." },
];

export default function Alerts() {
  const [activeTab, setActiveTab] = useState(window.innerWidth < 768 ? "personalized" : "all");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [selectedBus, setSelectedBus] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [permission, setPermission] = useState<NotificationPermission>(NotificationService.permissionStatus);
  const { user, userData } = useAuth();
  const isInitialLoad = useRef(true);
  const subscribedBuses = userData?.subscribedBuses || [];

  useEffect(() => {
    setPermission(NotificationService.permissionStatus);
    const q = query(collection(db, "alerts"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newAlerts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAlerts(newAlerts);
      isInitialLoad.current = false;
    });
    return () => unsubscribe();
  }, []); // Only fetch alerts on mount

  const handleEnableNotifications = async () => {
    if (!user) {
      alert("Please login to subscribe to bus alerts.");
      return;
    }
    
    // Always show the subscription modal
    setIsSubscribing(true);

    // If permission isn't granted yet, try to request it
    if (permission !== "granted") {
      try {
        const newPermission = await NotificationService.requestPermission();
        setPermission(newPermission);
      } catch (err) {
        console.error("Permission request failed:", err);
      }
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedBus) return;

    setIsSaving(true);
    setSuccess(false);
    
    try {
      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        subscribedBuses: arrayUnion(selectedBus)
      }, { merge: true });
      
      setSuccess(true);
      setTimeout(() => {
        setIsSubscribing(false);
        setSuccess(false);
        setSelectedBus("");
      }, 2500);
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save subscription. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUnsubscribe = async (e: React.MouseEvent, bus: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    try {
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, {
        subscribedBuses: arrayRemove(bus)
      });
    } catch (err) {
      console.error("Unsubscribe failed:", err);
    }
  };

  const filteredAlerts = activeTab === "all" 
    ? alerts 
    : activeTab === "personalized"
    ? alerts.filter(a => subscribedBuses.includes((a as any).bus))
    : alerts.filter(a => a.type === activeTab);

  const getIcon = (type: string) => {
    switch(type) {
      case "major": return <AlertTriangle className="text-red-600" size={24} />;
      case "minor": return <Clock className="text-amber-600" size={24} />;
      default: return <Info className="text-blue-600" size={24} />;
    }
  };

  const getColorClass = (type: string) => {
    switch(type) {
      case "major": return "bg-red-50 border-red-100";
      case "minor": return "bg-amber-50 border-amber-100";
      default: return "bg-blue-50 border-blue-100";
    }
  };

  return (
    <div className="py-20 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 md:mb-12 gap-6">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-gray-900 tracking-tighter uppercase mb-2 sm:mb-4">Service <span className="text-amts-primary">Alerts</span></h1>
            <p className="text-gray-500 text-sm sm:text-base">Stay informed about route changes, delays, and important updates.</p>
          </div>
          <div className="flex bg-amts-bg rounded-[1.5rem] p-1.5 gap-1 overflow-x-auto scrollbar-hide shrink-0 max-w-full">
            {["all", "personalized", "major", "minor", "info"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black capitalize transition-all whitespace-nowrap ${
                  activeTab === tab ? "bg-amts-primary text-white shadow-xl shadow-amts-primary/30" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {activeTab === "personalized" && subscribedBuses.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-amts-bg p-8 rounded-[2.5rem] mb-8 overflow-hidden"
              >
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-4 pl-2">Active Subscriptions</h3>
                <div className="flex flex-wrap gap-2">
                  {subscribedBuses.map((bus: string) => (
                    <div key={bus} className="inline-flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-sm border border-black/5 group hover:border-amts-primary/30 transition-all">
                      <span className="font-bold text-gray-900">Bus {bus}</span>
                      <button 
                        onClick={(e) => handleUnsubscribe(e, bus)}
                        className="p-2 -mr-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all flex items-center justify-center"
                        title="Remove subscription"
                      >
                        <X size={16} fill="currentColor" className="stroke-[3]" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {filteredAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`flex flex-col sm:flex-row gap-4 sm:gap-6 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border-2 ${getColorClass(alert.type)} relative group overflow-hidden`}
              >
                <div className="shrink-0 pt-1">
                  <div className="p-3 sm:p-4 bg-white rounded-2xl shadow-sm inline-flex">
                    {getIcon(alert.type)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-2 gap-2 sm:gap-0">
                    <div className="flex flex-col">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">{alert.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-md ${
                          (alert as any).bus === "ALL" ? "bg-gray-900 text-white" : "bg-amts-primary text-white"
                        }`}>
                          {(alert as any).bus === "ALL" ? "System Update" : `Bus ${(alert as any).bus}`}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 shrink-0">{alert.time}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed max-w-2xl text-base sm:text-lg">{alert.desc}</p>
                  
                  <div className="mt-6 flex gap-3">
                    <div className="px-3 py-1 bg-white border border-black/5 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:bg-amts-primary group-hover:text-white group-hover:border-transparent transition-all">
                      {alert.category}
                    </div>
                  </div>
                </div>

                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/40 blur-3xl group-hover:scale-150 transition-transform duration-1000 rounded-full" />
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                  <Bell size={64} className="rotate-12" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 p-12 bg-gray-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center gap-10">
          <div className="w-20 h-20 rounded-3xl bg-amts-secondary flex items-center justify-center shrink-0 shadow-lg rotate-3">
            <Bell size={40} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Get Real-Time Push Alerts</h3>
            <p className="text-white/60 mb-6">Enable notifications to get instant route updates directly on your device.</p>
            <button 
              onClick={handleEnableNotifications}
              className="bg-white text-gray-900 px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform active:scale-95"
            >
              {permission === "granted" ? "ADD BUS SUBSCRIPTION" : "ENABLE NOTIFICATIONS"}
            </button>
          </div>
        </div>

        {/* Subscription Modal */}
      <AnimatePresence>
        {isSubscribing && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSaving && setIsSubscribing(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-2xl overflow-hidden z-[1001]"
            >
              {success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <Check size={48} className="stroke-[3]" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-3 uppercase tracking-tighter italic">Subscribed!</h3>
                  <p className="text-gray-500 font-medium">You will now receive alerts for <span className="text-amts-primary font-black">Bus {selectedBus}</span>.</p>
                </motion.div>
              ) : (
                <>
                  <button 
                    onClick={() => !isSaving && setIsSubscribing(false)}
                    className="absolute top-6 right-6 p-2.5 text-gray-400 hover:bg-gray-100 rounded-full transition-all active:scale-75 cursor-pointer z-50"
                    aria-label="Close"
                    type="button"
                  >
                    <X size={24} />
                  </button>
                  <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-amts-primary/5 text-amts-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Bell size={32} />
                    </div>
                    <h3 className="text-3xl font-black text-gray-900 tracking-tighter uppercase mb-2 italic">Select <span className="text-amts-primary">Bus</span></h3>
                    <p className="text-gray-500 text-sm font-medium">Enter the bus number you want to prioritize.</p>
                  </div>
                  <form onSubmit={handleSubscribe} className="space-y-6">
                    <div className="relative group">
                      <Bell className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-amts-primary transition-colors" size={20} />
                      <input 
                        type="text" 
                        placeholder="Ex: 101, 202A..."
                        required
                        list="available-buses"
                        className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 outline-none rounded-2xl transition-all text-lg font-black uppercase"
                        value={selectedBus}
                        onChange={(e) => setSelectedBus(e.target.value.toUpperCase())}
                        disabled={isSaving}
                        autoFocus
                      />
                      <datalist id="available-buses">
                        <option value="101" />
                        <option value="202" />
                        <option value="151" />
                        <option value="501" />
                        <option value="707" />
                      </datalist>
                    </div>
                    <button 
                      type="submit"
                      disabled={isSaving || !selectedBus}
                      className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-lg shadow-xl shadow-gray-200 flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 hover:bg-black"
                    >
                      {isSaving ? (
                        <div className="flex items-center gap-2">
                          <Loader2 className="animate-spin" size={24} />
                          <span className="uppercase tracking-widest text-sm">Processing...</span>
                        </div>
                      ) : (
                        <span className="uppercase tracking-widest">Submit Subscription</span>
                      )}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
