import { motion, useScroll, useTransform } from "motion/react";
import { ShoppingCart, Play, Trophy, Music, Star, Zap, Users, ArrowRight, Instagram, Twitter, Youtube, Brain } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useRef } from "react";
import { PEPSI_COPY } from "@/src/constants/copy";

export const Navbar = ({ onShowPsychology }: { onShowPsychology: () => void }) => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass m-4 rounded-full"
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-pepsi-blue rounded-full flex items-center justify-center font-black text-xl italic">P</div>
        <span className="font-display font-bold text-xl tracking-tighter uppercase">Pepsi KSA</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest">
        <a href="#products" className="hover:text-pepsi-red transition-colors">Vibe Check</a>
        <a href="#campaign" className="hover:text-pepsi-red transition-colors">The Pulse</a>
        <a href="#community" className="hover:text-pepsi-red transition-colors">Creators</a>
        <button 
          onClick={onShowPsychology}
          className="flex items-center gap-2 text-pepsi-blue hover:text-pepsi-red transition-colors font-black"
        >
          <Brain size={16} />
          Insights
        </button>
      </div>

      <button className="bg-pepsi-blue hover:bg-pepsi-red text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2 group">
        <ShoppingCart size={16} className="group-hover:rotate-12 transition-transform" />
        {PEPSI_COPY.ctas[0]}
      </button>
    </motion.nav>
  );
};

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 5, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-pepsi-blue/40 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -5, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-pepsi-red/30 rounded-full blur-[150px]" 
        />
      </div>

      <div className="container mx-auto px-6 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-pepsi-silver text-[10px] uppercase tracking-[0.4em] mb-8">
            <Zap size={12} className="text-pepsi-red" />
            {PEPSI_COPY.campaigns[0]}
          </div>
          
          <h1 className="font-display text-7xl md:text-[14rem] font-black leading-[0.8] tracking-tighter uppercase mb-8">
            {PEPSI_COPY.heroHeadlines[0].split('.')[0]} <br />
            <span className="text-pepsi-blue italic">{PEPSI_COPY.heroHeadlines[0].split('.')[1]}</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-pepsi-silver text-lg md:text-2xl font-light leading-relaxed mb-12">
            The flavor of a generation that never sleeps. <br className="hidden md:block" />
            Bold, cold, and ready for whatever's next.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full md:w-auto bg-pepsi-blue text-white px-12 py-6 rounded-full font-black text-xl uppercase tracking-wider shadow-[0_0_30px_rgba(0,75,147,0.4)] hover:bg-pepsi-red transition-all"
          >
            {PEPSI_COPY.ctas[1]}
          </motion.button>
          <motion.button 
            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            className="w-full md:w-auto border-2 border-white/20 px-12 py-6 rounded-full font-black text-xl uppercase tracking-wider flex items-center justify-center gap-4 group"
          >
            <Play size={24} fill="currentColor" className="group-hover:scale-110 transition-transform" />
            The Film
          </motion.button>
        </div>
      </div>

      {/* Hero Can Interaction */}
      <motion.div 
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        animate={{ 
          y: [0, -30, 0],
          rotate: [15, 10, 15]
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[-15%] right-[-10%] md:right-[5%] w-[350px] md:w-[600px] cursor-grab active:cursor-grabbing z-20"
      >
        <div className="aspect-[1/2] bg-gradient-to-b from-pepsi-blue via-pepsi-blue to-black rounded-[60px] border-8 border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          <div className="text-[12rem] font-black italic text-white/10 absolute rotate-[-90deg] whitespace-nowrap group-hover:text-white/20 transition-colors">PEPSI</div>
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center z-10 shadow-inner">
             <div className="w-24 h-24 rounded-full bg-pepsi-blue flex items-center justify-center text-4xl font-black italic text-white">P</div>
          </div>
          {/* Condensation effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="absolute bg-white/20 rounded-full blur-[1px]"
                style={{
                  width: Math.random() * 4 + 2 + 'px',
                  height: Math.random() * 4 + 2 + 'px',
                  top: Math.random() * 100 + '%',
                  left: Math.random() * 100 + '%'
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export const ValueProp = () => {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="w-12 h-12 bg-pepsi-blue/20 rounded-xl flex items-center justify-center text-pepsi-blue">
              <Zap size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">Instant Refresh</h3>
            <p className="text-pepsi-silver font-light leading-relaxed">
              Cold-filtered for that sharp, crisp snap that resets your vibe in seconds.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="w-12 h-12 bg-pepsi-red/20 rounded-xl flex items-center justify-center text-pepsi-red">
              <Users size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">Cultural Pulse</h3>
            <p className="text-pepsi-silver font-light leading-relaxed">
              From Riyadh's streets to the global stage, we fuel the creators of tomorrow.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="w-12 h-12 bg-pepsi-silver/20 rounded-xl flex items-center justify-center text-pepsi-silver">
              <Trophy size={24} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">Unmatched Legacy</h3>
            <p className="text-pepsi-silver font-light leading-relaxed">
              Decades of bold flavor, reimagined for a generation that demands more.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const ProductHighlights = () => {
  const products = [
    { 
      name: PEPSI_COPY.products.classic.name, 
      color: "bg-pepsi-blue", 
      tag: PEPSI_COPY.products.classic.tagline,
      desc: PEPSI_COPY.products.classic.description
    },
    { 
      name: PEPSI_COPY.products.zero.name, 
      color: "bg-zinc-900", 
      tag: PEPSI_COPY.products.zero.tagline,
      desc: PEPSI_COPY.products.zero.description
    },
    { 
      name: PEPSI_COPY.products.diet.name, 
      color: "bg-pepsi-silver", 
      tag: PEPSI_COPY.products.diet.tagline,
      desc: PEPSI_COPY.products.diet.description
    },
  ];

  return (
    <section id="products" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">
            PICK YOUR <span className="text-stroke">VIBE</span>
          </h2>
          <p className="text-pepsi-silver uppercase tracking-[0.3em] text-xs">Find your perfect match</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -20 }}
              className="group relative aspect-[4/5] rounded-[40px] overflow-hidden bg-zinc-950 border border-white/5 p-10 flex flex-col justify-between"
            >
              <div className="z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-pepsi-red text-[10px] uppercase tracking-widest font-bold mb-4">{product.tag}</span>
                <h3 className="text-4xl font-black uppercase leading-none mb-4">{product.name}</h3>
                <p className="text-pepsi-silver text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {product.desc}
                </p>
              </div>
              
              <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-30 transition-all duration-700", product.color)} />
              
              <div className="relative z-10 flex justify-center py-12">
                <motion.div 
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-32 h-64 bg-gradient-to-br from-white/20 to-transparent rounded-2xl border border-white/10 flex items-center justify-center text-2xl font-black italic text-white/5 shadow-2xl"
                >
                  CAN
                </motion.div>
              </div>

              <button className="z-10 w-full py-5 rounded-2xl bg-white text-black font-black uppercase text-sm tracking-widest transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                {PEPSI_COPY.ctas[6]}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SocialProof = () => {
  const creators = [
    { name: "@Ahmed_KSA", role: "Digital Artist", img: "A" },
    { name: "@Sara_Beats", role: "Music Producer", img: "S" },
    { name: "@Riyadh_Skater", role: "Street Athlete", img: "R" },
    { name: "@Jeddah_Vibe", role: "Content Creator", img: "J" },
  ];

  return (
    <section id="community" className="py-32 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div className="text-left">
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter">
              PULSE OF THE <br /> <span className="text-pepsi-blue">STREET</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex -space-x-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-zinc-950 bg-pepsi-blue flex items-center justify-center font-bold text-xs">
                    {creators[i].img}
                  </div>
                ))}
             </div>
             <div className="text-sm font-bold uppercase tracking-widest">
                <span className="text-pepsi-red">10M+</span> CREATORS
             </div>
          </div>
        </div>

        <div className="flex gap-6 animate-marquee whitespace-nowrap">
          {[...creators, ...creators].map((creator, idx) => (
            <div 
              key={idx}
              className="inline-block w-72 p-8 rounded-3xl bg-black border border-white/5 space-y-4 shrink-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pepsi-blue flex items-center justify-center font-bold">{creator.img}</div>
                <div>
                  <div className="font-bold text-sm">{creator.name}</div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{creator.role}</div>
                </div>
              </div>
              <p className="text-sm text-pepsi-silver italic leading-relaxed whitespace-normal">
                "Nothing fuels my late-night sessions like a cold Pepsi Zero. It's the literal pulse of my creativity."
              </p>
              <div className="flex text-pepsi-red gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CampaignSection = () => {
  return (
    <section id="campaign" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="relative rounded-[60px] overflow-hidden bg-pepsi-blue p-12 md:p-24 flex flex-col items-center text-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/60 to-transparent" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.4em]">
              <Music size={14} />
              Pepsi Music Beats
            </div>
            <h2 className="font-display text-6xl md:text-[10rem] font-black uppercase leading-[0.8] tracking-tighter">
              {PEPSI_COPY.heroHeadlines[8].split('.')[0]} <br /> <span className="italic">{PEPSI_COPY.heroHeadlines[8].split('.')[1]}</span>
            </h2>
            <p className="max-w-xl mx-auto text-xl text-white/80 font-light">
              We're scouting for the next big sound in Saudi. Upload your track, get voted by the community, and win a professional studio session.
            </p>
            <button className="bg-white text-pepsi-blue px-12 py-6 rounded-full font-black text-xl uppercase tracking-wider hover:bg-pepsi-red hover:text-white transition-all">
              {PEPSI_COPY.ctas[5]}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const FinalCTA = () => {
  return (
    <section className="py-40 bg-black text-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-pepsi-blue/10 rounded-full blur-[150px]" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <h2 className="font-display text-7xl md:text-[12rem] font-black uppercase leading-[0.8] tracking-tighter">
            {PEPSI_COPY.heroHeadlines[7].split('.')[0]} <br /> <span className="text-stroke">{PEPSI_COPY.heroHeadlines[7].split('.')[1]}</span> <br />
            <span className="text-pepsi-red">TASTE IT.</span>
          </h2>
          <p className="max-w-xl mx-auto text-2xl text-pepsi-silver font-light">
            Your next moment is waiting. Grab the refresh that defines the now.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button className="w-full md:w-auto bg-pepsi-blue text-white px-16 py-8 rounded-full font-black text-2xl uppercase tracking-widest hover:bg-pepsi-red transition-all flex items-center justify-center gap-4 group">
              {PEPSI_COPY.ctas[0]}
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const CreativeDirection = () => {
  const prompts = [
    {
      title: "The Ice Snap",
      prompt: "Hyper-realistic close-up of a classic blue Pepsi can, explosive splash of crystal clear ice cubes and water droplets, high-speed photography, cinematic lighting, vibrant blue and silver reflections, 8k resolution, macro lens, professional product photography.",
      scene: "Ice Splash"
    },
    {
      title: "Desert Pulse",
      prompt: "Hyper-realistic Pepsi can standing on a sand dune in the Saudi Arabian desert at night, glowing blue and red neon lights illuminating the sand, futuristic cyberpunk vibe, starry night sky, dramatic shadows, sharp focus on the product, cinematic atmosphere, 8k, Unreal Engine 5 render style.",
      scene: "Saudi Neon"
    },
    {
      title: "The Refresh",
      prompt: "Hyper-realistic Pepsi glass bottle covered in fresh condensation and large water droplets, dramatic rim lighting, dark moody background, sharp reflections on the glass, high contrast, professional studio lighting, 8k resolution, photorealistic.",
      scene: "Water Drops"
    },
    {
      title: "Cyber Vibe",
      prompt: "Hyper-realistic Pepsi can centered in a dark, minimalist studio setting, glowing electric blue neon rings and accents in the background, sleek and premium feel, soft blue glow reflecting on the aluminum, 8k, cinematic composition.",
      scene: "Glowing Accents"
    }
  ];

  return (
    <section className="py-32 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Creative <span className="text-pepsi-blue">Direction</span>
          </h2>
          <p className="text-pepsi-silver uppercase tracking-widest text-xs">AI Visual Strategy & Prompts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {prompts.map((item, idx) => (
            <div key={idx} className="p-8 rounded-[32px] bg-zinc-900 border border-white/10 hover:border-pepsi-blue/50 transition-colors group">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-black uppercase text-xl">{item.title}</h4>
                <span className="text-[10px] font-bold uppercase tracking-widest text-pepsi-red">{item.scene}</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/50 border border-white/5 font-mono text-xs text-zinc-400 leading-relaxed group-hover:text-pepsi-silver transition-colors">
                "{item.prompt}"
              </div>
              <button className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-pepsi-blue hover:text-pepsi-red transition-colors">
                Copy Prompt <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ProductPage = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="container mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-pepsi-silver hover:text-white transition-colors mb-12 uppercase text-xs font-black tracking-widest"
        >
          <ArrowRight className="rotate-180" size={16} />
          Back to Vibe
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Product Presentation */}
          <div className="relative aspect-[4/5] rounded-[40px] bg-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden group">
            <div className="absolute inset-0 bg-pepsi-blue/10 group-hover:bg-pepsi-blue/20 transition-colors" />
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [5, 0, 5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-48 h-96 bg-pepsi-blue rounded-3xl border-4 border-white/20 shadow-2xl flex items-center justify-center text-4xl font-black italic text-white/10 relative"
            >
              PEPSI
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-pepsi-red rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg">
                NEW
              </div>
            </motion.div>
            
            {/* Floating Badges */}
            <div className="absolute top-8 left-8 space-y-2">
              <div className="glass px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <Star size={12} className="text-pepsi-red" fill="currentColor" />
                4.9/5 Rating
              </div>
              <div className="glass px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <Users size={12} className="text-pepsi-blue" />
                Trending in Riyadh
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-pepsi-red font-black uppercase text-xs tracking-[0.4em]">The Original Refresh</span>
              <h1 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                Pepsi <br /> <span className="text-pepsi-blue">Classic</span>
              </h1>
              <div className="flex items-center gap-4 text-2xl font-black">
                <span className="text-white">SAR 3.50</span>
                <span className="text-zinc-600 line-through text-lg font-medium">SAR 4.50</span>
                <span className="bg-pepsi-red text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest">22% OFF</span>
              </div>
            </div>

            {/* Flavor Highlights */}
            <div className="space-y-4">
              <h4 className="font-bold uppercase text-xs tracking-widest text-pepsi-silver">Flavor Profile</h4>
              <div className="flex flex-wrap gap-3">
                {["Crisp Snap", "Caramel Notes", "Bold Fizz", "Citrus Spark"].map((tag, i) => (
                  <div key={i} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest">
                    {tag}
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 space-y-2">
                <Zap size={20} className="text-pepsi-blue" />
                <h5 className="font-bold uppercase text-xs">Instant Energy</h5>
                <p className="text-[10px] text-zinc-500 leading-relaxed">The perfect caffeine kick to fuel your ambition.</p>
              </div>
              <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 space-y-2">
                <Play size={20} className="text-pepsi-red" />
                <h5 className="font-bold uppercase text-xs">Social Catalyst</h5>
                <p className="text-[10px] text-zinc-500 leading-relaxed">Made for sharing moments with the crew.</p>
              </div>
            </div>

            {/* Urgency Element */}
            <div className="p-4 rounded-2xl bg-pepsi-red/10 border border-pepsi-red/20 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-pepsi-red flex items-center justify-center animate-pulse">
                <ShoppingCart size={18} />
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-widest text-pepsi-red">Limited Stock Left</div>
                <div className="text-[10px] text-pepsi-silver">Only 12 cases remaining at your nearest Riyadh store.</div>
              </div>
            </div>

            {/* CTA Strategy */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-pepsi-blue hover:bg-pepsi-red text-white py-6 rounded-2xl font-black text-xl uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(0,75,147,0.3)] flex items-center justify-center gap-3 group">
                Add to Cart
                <ShoppingCart className="group-hover:rotate-12 transition-transform" />
              </button>
              <button className="flex-1 border-2 border-white/10 hover:bg-white/5 text-white py-6 rounded-2xl font-black text-xl uppercase tracking-widest transition-all">
                Find Store
              </button>
            </div>

            {/* Mobile Sticky CTA Placeholder (Logic in App.tsx) */}
            <p className="text-[10px] text-zinc-600 uppercase tracking-widest text-center">
              Free delivery on orders over SAR 50. Secure checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/10 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-pepsi-blue rounded-full flex items-center justify-center font-black text-xl italic">P</div>
              <span className="font-display font-bold text-2xl tracking-tighter uppercase">Pepsi KSA</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Fueling the ambition of Saudi Arabia's youth since day one. Thirsty for more.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pepsi-blue transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pepsi-blue transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pepsi-blue transition-colors"><Youtube size={18} /></a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold uppercase text-xs tracking-widest text-pepsi-red">Explore</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Campaigns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vision 2030</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase text-xs tracking-widest text-pepsi-red">Support</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase text-xs tracking-widest text-pepsi-red">Newsletter</h4>
            <p className="text-sm text-zinc-500">Get the latest drops and beats.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm w-full focus:outline-none focus:border-pepsi-blue" />
              <button className="bg-pepsi-blue p-2 rounded-full"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-zinc-600 font-bold">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
          <div className="text-[10px] text-zinc-700 uppercase tracking-widest">
            © 2026 PepsiCo Saudi Arabia. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
