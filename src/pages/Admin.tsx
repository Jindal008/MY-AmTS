import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Trash2, 
  Bell, 
  Landmark, 
  MessageSquare, 
  Check, 
  Loader2, 
  AlertTriangle,
  Info,
  Clock,
  Send,
  X
} from "lucide-react";
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

type Tab = "alerts" | "schemes" | "feedback";

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>("alerts");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<{ alerts: any[], schemes: any[], feedback: any[] }>({
    alerts: [],
    schemes: [],
    feedback: []
  });
  
  const { user } = useAuth();
  const navigate = useNavigate();

  // Redirect if not admin
  useEffect(() => {
    const isAdmin = user?.email === "admin@amts.guj" || user?.email === "hetpatel10032006@gmail.com";
    if (user && !isAdmin) {
      navigate("/");
    }
  }, [user, navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [alertsSnap, schemesSnap, feedbackSnap] = await Promise.all([
        getDocs(query(collection(db, "alerts"), orderBy("createdAt", "desc"))),
        getDocs(query(collection(db, "schemes"), orderBy("createdAt", "desc"))),
        getDocs(query(collection(db, "feedback"), orderBy("createdAt", "desc")))
      ]);

      setData({
        alerts: alertsSnap.docs.map(d => ({ id: d.id, ...d.data() })),
        schemes: schemesSnap.docs.map(d => ({ id: d.id, ...d.data() })),
        feedback: feedbackSnap.docs.map(d => ({ id: d.id, ...d.data() }))
      });
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (coll: string, id: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteDoc(doc(db, coll, id));
      fetchData();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="py-20 min-h-screen bg-amts-bg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="font-display text-5xl font-black text-gray-900 tracking-tighter uppercase mb-2">Admin <span className="text-amts-primary">Dashboard</span></h1>
            <p className="text-gray-500 font-medium">Manage system-wide alerts, travel schemes, and view user feedback.</p>
          </div>
          
          <div className="flex bg-white rounded-2xl p-2 shadow-sm border border-black/5 gap-1">
            {(["alerts", "schemes", "feedback"] as Tab[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl text-sm font-black capitalize transition-all flex items-center gap-2 ${
                  activeTab === tab ? "bg-amts-primary text-white shadow-lg shadow-amts-primary/20" : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab === "alerts" && <Bell size={16} />}
                {tab === "schemes" && <Landmark size={16} />}
                {tab === "feedback" && <MessageSquare size={16} />}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="animate-spin text-amts-primary" size={48} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === "alerts" && <AlertsManager alerts={data.alerts} onRefresh={fetchData} onDelete={(id) => handleDelete("alerts", id)} />}
            {activeTab === "schemes" && <SchemesManager schemes={data.schemes} onRefresh={fetchData} onDelete={(id) => handleDelete("schemes", id)} />}
            {activeTab === "feedback" && <FeedbackViewer feedback={data.feedback} />}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

function AlertsManager({ alerts, onRefresh, onDelete }: { alerts: any[], onRefresh: () => void, onDelete: (id: string) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    type: "info",
    category: "general",
    title: "",
    bus: "ALL",
    desc: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addDoc(collection(db, "alerts"), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setShowForm(false);
      setFormData({ type: "info", category: "general", title: "", bus: "ALL", desc: "" });
      onRefresh();
    } catch (err) {
      console.error("Save failed:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-amts-primary pl-4">System Alerts</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-black transition-all"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? "Cancel" : "Add Alert"}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: "auto", opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Alert Type</label>
                <select 
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <option value="info">Information</option>
                  <option value="minor">Minor Delay</option>
                  <option value="major">Major Change/Diversion</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Bus Number</label>
                <input 
                  type="text"
                  placeholder="e.g. 101 or ALL"
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.bus}
                  onChange={e => setFormData({...formData, bus: e.target.value.toUpperCase()})}
                  required
                />
              </div>

              <div className="md:col-span-2 space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Title</label>
                <input 
                  type="text"
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>

              <div className="md:col-span-2 space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Description</label>
                <textarea 
                  rows={3}
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.desc}
                  onChange={e => setFormData({...formData, desc: e.target.value})}
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={saving}
                className="md:col-span-2 py-4 bg-amts-primary text-white rounded-2xl font-black text-lg shadow-lg flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {saving ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                PUBLISH ALERT
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4">
        {alerts.map(alert => (
          <div key={alert.id} className="bg-white p-6 rounded-3xl border border-black/5 flex items-center gap-6 group hover:shadow-lg transition-all">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
              alert.type === 'major' ? 'bg-red-100 text-red-600' : 
              alert.type === 'minor' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
            }`}>
              {alert.type === 'major' ? <AlertTriangle size={20} /> : alert.type === 'minor' ? <Clock size={20} /> : <Info size={20} />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h4 className="font-bold text-gray-900">{alert.title}</h4>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-gray-100 rounded text-gray-400">Bus {alert.bus}</span>
              </div>
              <p className="text-sm text-gray-500 line-clamp-1">{alert.desc}</p>
            </div>
            <button 
              onClick={() => onDelete(alert.id)}
              className="p-3 text-gray-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        {alerts.length === 0 && <div className="text-center py-12 text-gray-400 font-medium italic">No alerts published yet.</div>}
      </div>
    </motion.div>
  );
}

function SchemesManager({ schemes, onRefresh, onDelete }: { schemes: any[], onRefresh: () => void, onDelete: (id: string) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    validity: "",
    category: "General",
    features: [""]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addDoc(collection(db, "schemes"), {
        ...formData,
        features: formData.features.filter(f => f.trim() !== ""),
        createdAt: serverTimestamp()
      });
      setShowForm(false);
      setFormData({ title: "", price: "", validity: "", category: "General", features: [""] });
      onRefresh();
    } catch (err) {
      console.error("Save failed:", err);
    } finally {
      setSaving(false);
    }
  };

  const updateFeature = (index: number, val: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = val;
    setFormData({ ...formData, features: newFeatures });
  };

  const addFeature = () => setFormData({ ...formData, features: [...formData.features, ""] });

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-amts-primary pl-4">AMTS Schemes</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-black transition-all"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? "Cancel" : "Add Scheme"}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: "auto", opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-xl grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Scheme Title</label>
                <input 
                  type="text"
                  placeholder="e.g. Monthly Pass"
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Price</label>
                <input 
                  type="text"
                  placeholder="e.g. ₹500"
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Validity</label>
                <input 
                  type="text"
                  placeholder="e.g. 30 Days"
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.validity}
                  onChange={e => setFormData({...formData, validity: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Category</label>
                <input 
                  type="text"
                  placeholder="e.g. Students"
                  className="w-full p-4 bg-gray-50 rounded-2xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  required
                />
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="flex justify-between items-center pr-2">
                  <label className="block text-xs font-black uppercase text-gray-400 tracking-widest pl-2">Features</label>
                  <button type="button" onClick={addFeature} className="text-amts-primary text-[10px] font-black uppercase tracking-widest hover:underline">+ Add Row</button>
                </div>
                <div className="grid gap-3">
                  {formData.features.map((f, i) => (
                    <input 
                      key={i}
                      type="text"
                      placeholder={`Feature ${i+1}`}
                      className="w-full p-3 bg-gray-50 rounded-xl font-bold border-2 border-transparent focus:border-amts-primary/20 outline-none"
                      value={f}
                      onChange={e => updateFeature(i, e.target.value)}
                    />
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                disabled={saving}
                className="md:col-span-2 py-4 bg-amts-primary text-white rounded-2xl font-black text-lg shadow-lg flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {saving ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                SAVE SCHEME
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {schemes.map(scheme => (
          <div key={scheme.id} className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm group hover:shadow-xl transition-all relative">
            <h4 className="text-xl font-black text-gray-900 mb-2">{scheme.title}</h4>
            <div className="text-3xl font-black text-amts-primary mb-4">{scheme.price}</div>
            <div className="space-y-3 mb-6">
              {scheme.features.slice(0, 3).map((f: string, i: number) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                  <Check size={14} className="text-green-500" /> {f}
                </div>
              ))}
            </div>
            <button 
              onClick={() => onDelete(scheme.id)}
              className="absolute top-6 right-6 p-2 text-gray-200 hover:text-red-500 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        {schemes.length === 0 && <div className="md:col-span-3 text-center py-12 text-gray-400 font-medium italic">No travel schemes added yet.</div>}
      </div>
    </motion.div>
  );
}

function FeedbackViewer({ feedback }: { feedback: any[] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-amts-primary pl-4">Customer Feedback</h2>
      
      <div className="grid gap-6">
        {feedback.map(f => (
          <div key={f.id} className="bg-white p-8 rounded-[3rem] border border-black/5 shadow-sm hover:shadow-lg transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 font-black">
                  {f.userName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{f.userName}</h4>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">{f.userEmail}</p>
                </div>
              </div>
              <div className="px-3 py-1 bg-amts-bg rounded-lg text-[10px] font-black uppercase text-gray-400 tracking-widest">
                {f.category}
              </div>
            </div>
            
            <div className="space-y-4">
              <h5 className="text-lg font-bold text-gray-900">“{f.subject}”</h5>
              <p className="text-gray-600 leading-relaxed italic border-l-2 border-amts-primary/10 pl-6">{f.message}</p>
            </div>
            
            <div className="mt-8 flex justify-end">
              <span className="text-[10px] font-black uppercase text-gray-300 tracking-[0.2em]">
                Received: {f.createdAt?.toDate ? f.createdAt.toDate().toLocaleDateString() : 'Recent'}
              </span>
            </div>
          </div>
        ))}
        {feedback.length === 0 && <div className="text-center py-20 text-gray-400 font-medium italic">No feedback received from customers yet.</div>}
      </div>
    </motion.div>
  );
}
