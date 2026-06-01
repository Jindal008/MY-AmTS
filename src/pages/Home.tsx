import { motion } from "motion/react";
import { ArrowRight, MapPin, Clock, ShieldCheck, Star, Bus } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-amts-bg py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-2 px-4 rounded-full bg-amts-primary/10 text-amts-primary font-bold text-sm mb-6 tracking-widest uppercase">
              Official City Bus Portal
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-black text-gray-900 leading-[0.85] mb-8 tracking-tighter">
              REDEFINING <br />
              <span className="text-amts-primary">CITY TRAVEL</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              Experience the heart of Ahmedabad with AMTS. Reliable routes, real-time alerts, and a smarter way to commute every day.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/live" className="group bg-amts-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-amts-primary transition-all shadow-xl shadow-amts-primary/30 active:scale-95">
                Track Your Bus <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/routes" className="px-8 py-4 rounded-2xl font-bold border-2 border-amts-primary text-amts-primary hover:bg-amts-primary/5 transition-all">
                View Routes
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-amts-primary/10 rounded-[3rem] blur-3xl" />
            <img 
              src="https://picsum.photos/seed/bus-ahmedabad/800/600" 
              alt="AMTS Bus" 
              referrerPolicy="no-referrer"
              className="relative w-full rounded-[2.5rem] shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl font-bold mb-4">Why Choose My AMTS?</h2>
            <div className="w-20 h-1.5 bg-amts-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Smart Routes", desc: "Optimized paths connecting every corner of Ahmedabad." },
              { icon: Clock, title: "Live Schedules", desc: "Never miss a bus again with precision timing updates." },
              { icon: ShieldCheck, title: "Safety First", desc: "Monitored commutes ensuring a secure journey for all." },
              { icon: Star, title: "Best Schemes", desc: "Special passes for students, seniors, and daily travelers." },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-[2rem] bg-amts-bg border border-amts-primary/5 hover:border-amts-primary/20 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-amts-primary/10 flex items-center justify-center text-amts-primary mb-6 group-hover:bg-amts-primary group-hover:text-white transition-colors">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-amts-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 opacity-10 rotate-12">
          <Bus size={400} />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative flex flex-wrap justify-around gap-12">
          {[
            { val: "200+", label: "Routes Covered" },
            { val: "1000+", label: "Daily Buses" },
            { val: "5L+", label: "Daily Passengers" },
            { val: "24/7", label: "Support" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="font-display text-5xl font-black text-white mb-2">{stat.val}</div>
              <div className="text-white/70 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
