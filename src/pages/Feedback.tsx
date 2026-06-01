import React, { useState } from "react";
import { Send, MessageSquare, Star, User, Mail, ThumbsUp, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";

export default function Feedback() {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const { user, userData } = useAuth();
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    category: "General"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    try {
      await addDoc(collection(db, "feedback"), {
        ...formData,
        rating,
        userId: user.uid,
        userName: userData?.fullName || user.displayName || "Anonymous",
        userEmail: user.email,
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Feedback failed:", err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-amts-bg p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[4rem] text-center max-w-lg shadow-2xl border-4 border-amts-primary/10"
        >
          <div className="w-24 h-24 bg-amts-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-amts-primary">
            <ThumbsUp size={48} />
          </div>
          <h2 className="font-display text-4xl font-black mb-4 tracking-tighter uppercase">Thank You!</h2>
          <p className="text-gray-500 text-lg mb-8">Your feedback helps us make traveling in Ahmedabad better for everyone. We appreciate your voice.</p>
          <button 
            onClick={() => { setSubmitted(false); setRating(0); }}
            className="w-full py-4 bg-amts-primary text-white rounded-2xl font-bold shadow-lg shadow-amts-primary/20"
          >
            Submit Another Response
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-20 min-h-screen bg-amts-bg">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h1 className="font-display text-6xl font-black text-gray-900 mb-6 tracking-tighter uppercase">We Value Your <span className="text-amts-primary">Voice</span></h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Have a suggestion, a compliment, or a concern? Share it with us. Your feedback is the key to our constant improvement.
          </p>
          
          <div className="space-y-10">
            <div className="flex gap-6 items-start">
              <div className="p-4 bg-white rounded-2xl shadow-lg text-amts-primary"><MessageSquare size={32} /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Service Quality</h4>
                <p className="text-gray-500">Rate bus cleanliness, driver behavior, and punctuality.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="p-4 bg-white rounded-2xl shadow-lg text-amts-primary"><User size={32} /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Personal Experience</h4>
                <p className="text-gray-500">Tell us about your personal commute experience in any of our 1000+ buses.</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-amts-primary/5"
        >
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="flex justify-center gap-4 mb-4">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`transition-all duration-300 ${rating >= star ? "text-amts-primary scale-125" : "text-gray-200 hover:text-amts-primary/30"}`}
                >
                  <Star size={40} fill={rating >= star ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
            <div className="text-center text-xs font-black uppercase tracking-widest text-gray-400 mb-8">Rate Your Overall Satisfaction</div>

            <div className="space-y-6">
              <div className="relative">
                <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Subject" 
                  required
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white outline-none rounded-2xl transition-all"
                />
              </div>
              <div>
                <select
                  required
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white outline-none rounded-2xl transition-all font-bold"
                >
                  <option value="General">General Feedback</option>
                  <option value="Service">Service Quality</option>
                  <option value="Cleanliness">Cleanliness</option>
                  <option value="Staff">Staff Behavior</option>
                  <option value="App">App/Website Feedback</option>
                </select>
              </div>
              <div>
                <textarea 
                  rows={4} 
                  placeholder="Tell us what's on your mind..." 
                  required
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white outline-none rounded-2xl transition-all resize-none"
                />
              </div>
            </div>
            
            <button 
              type="submit"
              disabled={loading || rating === 0}
              className="w-full py-5 bg-amts-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-amts-primary/30 hover:bg-amts-primary/95 flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : "SEND FEEDBACK"}
              {!loading && <Send size={20} />}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
