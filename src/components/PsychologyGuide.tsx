import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Zap, Users, Star, Trophy, ArrowRight, Layout, Type, MousePointer2 } from "lucide-react";

interface TriggerProps {
  title: string;
  explanation: string;
  design: string;
  copy: string;
  cta: string;
  icon: React.ReactNode;
  color: string;
}

const TriggerCard: React.FC<TriggerProps> = ({ title, explanation, design, copy, cta, icon, color }) => (
  <div className="group border-b border-white/10 py-12 last:border-0">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Left: Explanation */}
      <div className="space-y-6">
        <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-lg`}>
          {icon}
        </div>
        <h3 className="font-display text-4xl font-black uppercase tracking-tight">{title}</h3>
        <p className="text-zinc-400 text-lg leading-relaxed font-light">
          {explanation}
        </p>
      </div>

      {/* Right: Application */}
      <div className="grid grid-cols-1 gap-4">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
          <div className="flex items-center gap-3 mb-4 text-pepsi-blue">
            <Layout size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Design Application</span>
          </div>
          <p className="text-sm text-zinc-300 font-medium leading-relaxed">{design}</p>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
          <div className="flex items-center gap-3 mb-4 text-pepsi-red">
            <Type size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Copy Application</span>
          </div>
          <p className="text-sm text-zinc-300 font-medium leading-relaxed">{copy}</p>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
          <div className="flex items-center gap-3 mb-4 text-pepsi-silver">
            <MousePointer2 size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">CTA Application</span>
          </div>
          <p className="text-sm text-zinc-300 font-medium leading-relaxed">{cta}</p>
        </div>
      </div>
    </div>
  </div>
);

export const PsychologyGuide = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const triggers: TriggerProps[] = [
    {
      title: "FOMO (Fear of Missing Out)",
      explanation: "Leverages the human instinct to avoid being left out of a rewarding experience. In the Pepsi site, this is achieved through limited-time offers, scarcity cues, and trending badges that signal high demand.",
      design: "Use high-contrast 'Limited Stock' badges, pulsing notification dots, and vibrant red accents to trigger a sense of urgency. Incorporate 'Trending' labels to show what others are currently enjoying.",
      copy: "Focus on scarcity and time-sensitivity. Phrases like 'Limited Stock Left', 'Only 12 cases remaining', and 'Don't just watch. Taste.' create a psychological pressure to act now.",
      cta: "Direct and urgent. Use 'Claim Your Refresh' or 'Grab the Hype' instead of generic 'Buy Now'. Add subtext about limited availability to reinforce the trigger.",
      icon: <Zap size={28} />,
      color: "bg-pepsi-red/20 text-pepsi-red"
    },
    {
      title: "Social Proof",
      explanation: "People look to others to determine correct behavior. By showcasing a massive community of creators and real-time social feeds, Pepsi validates the choice to consume the product as a 'cool' and 'correct' social move.",
      design: "Implement marquee scrolls of user-generated content, 'Face Piles' showing active users, and verified creator badges. Use star ratings and '10M+ Creators' counters to show scale.",
      copy: "Highlight the community. Use testimonials like 'Literal pulse of my creativity' and mention specific locations (e.g., 'Trending in Riyadh') to make the proof feel local and relevant.",
      cta: "Community-focused actions. 'Join the Pulse' or 'See the Creators' invites the user to become part of a larger, successful group rather than just making a purchase.",
      icon: <Users size={28} />,
      color: "bg-pepsi-blue/20 text-pepsi-blue"
    },
    {
      title: "Identity (Cool Lifestyle)",
      explanation: "Pepsi doesn't just sell a drink; it sells an identity. By aligning the brand with music, street culture, and digital art, it targets the user's 'Ideal Self'—someone who is bold, creative, and at the center of the action.",
      design: "Use 'Cyberpunk' aesthetics, neon lighting, and high-energy motion graphics. Feature creators in urban settings and use 'The Pulse' as a recurring visual theme to represent life and energy.",
      copy: "Aspirational and bold. 'Live Loud. Taste Bold.' and 'Born to be Bold' speak directly to the user's desire for status and self-expression. Use terms like 'Vibe Check' and 'The Pulse'.",
      cta: "Identity-affirming labels. 'Fuel Your Vibe' or 'Start the Snap' suggests that the product is a tool for the user to express their own unique personality and lifestyle.",
      icon: <Trophy size={28} />,
      color: "bg-pepsi-silver/20 text-pepsi-silver"
    },
    {
      title: "Instant Gratification",
      explanation: "The 'Snap' of a Pepsi can is a powerful sensory trigger for immediate reward. The website emphasizes the speed and intensity of the refresh to appeal to the brain's desire for quick dopamine hits.",
      design: "Macro photography of condensation, ice splashes, and bubbles. Use high-speed video clips and 'Snap' animations that mimic the physical experience of opening a cold can.",
      copy: "Sensory and immediate. 'The flavor of a generation that never sleeps' and 'Sharp, crisp snap that resets your vibe in seconds' emphasize the immediate physical benefit.",
      cta: "Action-oriented and rewarding. 'Taste the Moment' or 'Get the Edge' promises an immediate payoff. Use vibrant colors on buttons to make them look as refreshing as the product.",
      icon: <Star size={28} />,
      color: "bg-pepsi-blue/20 text-pepsi-blue"
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/95 backdrop-blur-2xl overflow-hidden"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-6xl h-full bg-zinc-950 rounded-[40px] border border-white/10 shadow-2xl flex flex-col relative"
          >
            {/* Header */}
            <div className="p-8 md:p-12 flex items-center justify-between border-b border-white/5">
              <div>
                <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter">
                  Psychology of <span className="text-pepsi-blue">Persuasion</span>
                </h2>
                <p className="text-pepsi-silver uppercase tracking-[0.3em] text-xs mt-2">Pepsi KSA Digital Strategy Breakdown</p>
              </div>
              <button 
                onClick={onClose}
                className="w-14 h-14 rounded-full bg-white/5 hover:bg-pepsi-red transition-colors flex items-center justify-center group"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-4 custom-scrollbar">
              <div className="max-w-3xl mb-16">
                <p className="text-xl text-zinc-400 font-light leading-relaxed">
                  The Pepsi digital experience is engineered to bypass logical resistance and speak directly to the emotional and instinctive brain. Here's how we apply the four core psychological triggers across the platform.
                </p>
              </div>

              {triggers.map((trigger, idx) => (
                <TriggerCard 
                  key={idx} 
                  title={trigger.title}
                  explanation={trigger.explanation}
                  design={trigger.design}
                  copy={trigger.copy}
                  cta={trigger.cta}
                  icon={trigger.icon}
                  color={trigger.color}
                />
              ))}

              {/* Summary Footer */}
              <div className="pt-20 pb-12 text-center">
                <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-pepsi-blue/10 border border-pepsi-blue/20 text-pepsi-blue font-black uppercase tracking-widest text-sm">
                  <Star size={18} fill="currentColor" />
                  Strategy: Bold. Fast. Unstoppable.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
