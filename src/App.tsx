/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Navbar, Hero, ValueProp, ProductHighlights, SocialProof, CampaignSection, CreativeDirection, FinalCTA, Footer, ProductPage } from "./components/PepsiSite";
import { PsychologyGuide } from "./components/PsychologyGuide";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Brain } from "lucide-react";

export default function App() {
  const [view, setView] = useState<"home" | "product">("home");
  const [showPsychology, setShowPsychology] = useState(false);

  return (
    <div className="min-h-screen bg-black selection:bg-pepsi-red selection:text-white relative">
      <Navbar onShowPsychology={() => setShowPsychology(true)} />
      
      <PsychologyGuide isOpen={showPsychology} onClose={() => setShowPsychology(false)} />
      
      <AnimatePresence mode="wait">
        {view === "home" ? (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <main>
              <Hero />
              <ValueProp />
              <div id="products">
                 <ProductHighlights />
                 <div className="container mx-auto px-6 pb-24 text-center">
                    <button 
                      onClick={() => setView("product")}
                      className="bg-white text-black px-12 py-6 rounded-full font-black text-xl uppercase tracking-widest hover:bg-pepsi-blue hover:text-white transition-all shadow-2xl"
                    >
                      Explore Classic
                    </button>
                 </div>
              </div>
              <SocialProof />
              <CampaignSection />
              <CreativeDirection />
              <FinalCTA />
            </main>
          </motion.div>
        ) : (
          <motion.div 
            key="product"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <ProductPage onBack={() => setView("home")} />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      {/* Mobile Sticky CTA - High Conversion Strategy */}
      {view === "product" && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden bg-black/80 backdrop-blur-xl border-t border-white/10"
        >
          <button className="w-full bg-pepsi-blue text-white py-5 rounded-2xl font-black text-lg uppercase tracking-widest flex items-center justify-center gap-3">
            <ShoppingCart size={20} />
            Grab for SAR 3.50
          </button>
        </motion.div>
      )}

      {/* Floating Psychology Toggle for Desktop */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowPsychology(true)}
        className="fixed bottom-8 right-8 z-[60] w-16 h-16 rounded-full bg-pepsi-blue hover:bg-pepsi-red text-white shadow-2xl flex items-center justify-center transition-colors hidden md:flex"
      >
        <Brain size={28} />
      </motion.button>
    </div>
  );
}
