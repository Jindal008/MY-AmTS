import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const FAQS = [
  { q: "How can I check the route for a specific bus number?", a: "You can use our 'Routes' explorer to search for any bus number or area. It provides a complete map of stops and frequency details." },
  { q: "Where can I apply for a student bus pass?", a: "Student passes are available in the 'Schemes' section. You can fill out the preliminary form online and then visit any AMTS terminal with your documents for verification." },
  { q: "Is the live tracking feature accurate?", a: "Yes, our buses are equipped with GPS trackers that update their location every 15-30 seconds. While generally accurate, minor delays may occur due to network signal." },
  { q: "How do I report a lost item in the bus?", a: "Please contact our 24/7 helpline at 1800-XXX-XXXX with the bus number and time of travel. We will coordinate with the Jamalpur lost and found department." },
  { q: "Can I use my Janmitra card in BRTS buses too?", a: "Absolutely! The Janmitra card is an integrated smart card that works across all AMTS, BRTS, and Ahmedabad Metro lines." },
  { q: "What should I do if a bus doesn't arrive as per schedule?", a: "Scheduled timings are subject to local traffic. We recommend checking the 'Live Tracking' feature for current bus locations for the most up-to-date arrival times." },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="py-20 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-amts-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-amts-primary">
            <HelpCircle size={40} />
          </div>
          <h1 className="font-display text-5xl font-black text-gray-900 mb-4 tracking-tighter uppercase">Frequently Asked <span className="text-amts-primary">Questions</span></h1>
          <p className="text-gray-500">Everything you need to know about commuting with AMTS.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx} 
              className={`rounded-3xl border-2 transition-all overflow-hidden ${openIdx === idx ? "bg-amts-bg border-amts-primary/20" : "bg-white border-gray-100 hover:border-amts-primary/10"}`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-8 text-left"
              >
                <span className={`text-xl font-bold ${openIdx === idx ? "text-amts-primary" : "text-gray-900"}`}>{faq.q}</span>
                <div className={`p-2 rounded-xl transition-all ${openIdx === idx ? "bg-amts-primary text-white rotate-180" : "bg-gray-100 text-gray-400"}`}>
                  {openIdx === idx ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 text-gray-600 leading-relaxed text-lg">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center p-12 bg-amts-bg rounded-[4rem] border-2 border-dashed border-amts-primary/10">
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-gray-500 mb-8">If you couldn't find the answer you're looking for, feel free to contact our support team.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-amts-primary text-white px-10 py-5 rounded-2xl font-black shadow-lg">EMAIL SUPPORT</button>
            <button className="bg-white text-gray-900 border border-gray-200 px-10 py-5 rounded-2xl font-black">CALL HELPLINE</button>
          </div>
        </div>
      </div>
    </div>
  );
}
