import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { GraduationCap, Briefcase, UserPlus, HeartPulse, CreditCard, Landmark, Check } from "lucide-react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { generateSchemeForm } from "../utils/formGenerator";

const SCHEMES = [
  {
    title: "Student Pass",
    icon: GraduationCap,
    color: "bg-blue-500",
    desc: "Unbeatable discounts for students commuting between home and institution.",
    eligibility: "Age 5-25 with valid school/college ID",
    benefit: "75% Discount on Monthly Pass",
  },
  {
    title: "Senior Citizen Pass",
    icon: HeartPulse,
    color: "bg-emerald-500",
    desc: "Dedicated travel support for our elders ensuring comfort and ease.",
    eligibility: "Age 60+ with government ID",
    benefit: "Free travel on designated routes",
  },
  {
    title: "Daily Commuter Pass",
    icon: Briefcase,
    color: "bg-amts-primary",
    desc: "Perfect for office-goers and daily travelers with limitless rides.",
    eligibility: "All citizens",
    benefit: "Flat monthly & yearly rates",
  },
  {
    title: "New Member Card",
    icon: UserPlus,
    color: "bg-amber-500",
    desc: "Digital smart cards for cashless and paperless travel experience.",
    eligibility: "All citizens",
    benefit: "10% Cashback on recharges",
  },
];

export default function Schemes() {
  const [schemes, setSchemes] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, "schemes"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setSchemes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="py-20 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl font-black text-gray-900 mb-4 tracking-tighter uppercase">Travel <span className="text-amts-primary">Schemes</span></h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Discover official AMTS schemes designed to make urban travel affordable for every segment of Ahmedabad's citizens.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Static Schemes */}
          {SCHEMES.map((scheme, idx) => (
            <motion.div
              key={scheme.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col sm:flex-row bg-amts-bg rounded-[3rem] overflow-hidden border border-transparent hover:border-amts-primary/20 transition-all p-4"
            >
              <div className={`sm:w-48 h-48 sm:h-full rounded-[2.5rem] ${scheme.color} flex items-center justify-center text-white shrink-0 shadow-lg`}>
                <scheme.icon size={64} strokeWidth={1.5} />
              </div>
              <div className="p-8 flex-1">
                <h3 className="text-2xl font-black mb-3 text-gray-900 uppercase tracking-tight">{scheme.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{scheme.desc}</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-amts-primary" />
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Eligibility:</span>
                    <span className="text-sm font-bold text-gray-700">{scheme.eligibility}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-amts-secondary" />
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Benefit:</span>
                    <span className="text-sm font-bold text-amts-primary">{scheme.benefit}</span>
                  </div>
                </div>
                <button 
                  onClick={() => generateSchemeForm(scheme.title)}
                  className="mt-8 w-full py-4 rounded-2xl bg-white border-2 border-gray-100 font-bold hover:border-amts-primary hover:text-amts-primary transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard size={18} /> Download Form
                </button>
                <p className="mt-4 text-[10px] text-gray-400 font-bold text-center uppercase tracking-tighter">
                  Submit form at your nearest AMTS office
                </p>
              </div>
            </motion.div>
          ))}

          {/* Admin Added Dynamic Schemes */}
          {schemes.map((scheme, idx) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (SCHEMES.length + idx) * 0.1 }}
              className="group flex flex-col sm:flex-row bg-white rounded-[3rem] overflow-hidden border border-black/5 hover:border-amts-primary/20 hover:shadow-xl transition-all p-4 shadow-sm"
            >
              <div className="sm:w-48 h-48 sm:h-full rounded-[2.5rem] bg-gray-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                <Landmark size={64} strokeWidth={1.5} />
              </div>
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">{scheme.title}</h3>
                  <span className="px-3 py-1 bg-amts-bg text-amts-primary text-[10px] font-black uppercase tracking-widest rounded-lg">{scheme.category}</span>
                </div>
                <div className="text-3xl font-black text-amts-primary mb-4 tracking-tighter">{scheme.price}</div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <Check size={16} className="text-green-500" />
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Validity:</span>
                    <span className="text-sm font-bold text-gray-700">{scheme.validity}</span>
                  </div>
                  {scheme.features?.slice(0, 2).map((feat: string, i: number) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check size={16} className="text-green-500" />
                      <span className="text-sm font-medium text-gray-600">{feat}</span>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={() => generateSchemeForm(scheme.title)}
                  className="mt-8 w-full py-4 rounded-2xl bg-gray-900 text-white font-bold hover:bg-amts-primary transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs"
                >
                  <CreditCard size={18} /> Download Form
                </button>
                <p className="mt-4 text-[10px] text-gray-400 font-bold text-center uppercase tracking-tighter">
                  Submit form at your nearest AMTS office
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-amts-primary rounded-[4rem] text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-20 opacity-10">
            <HeartPulse size={300} />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-display font-black mb-6">Janmitra Smart Card</h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Join thousands of Ahmedabadis using the Janmitra Card for seamless travel across AMTS and Ahmedabad Metro. Cashless, fast, and smart.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-amts-primary px-8 py-4 rounded-xl font-bold active:scale-95 transition-transform">Get Your Card</button>
              <button className="border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">Recharge Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
