import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Leaf, Wind, Sun, Sparkles, Loader2, Map, Droplets, Info } from 'lucide-react';
import { generateGardenPlan, type GardenPlan } from './lib/gemini';

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<GardenPlan | null>(null);

  const handleDream = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    try {
      const result = await generateGardenPlan(input);
      setPlan(result);
    } catch (error) {
      console.error('Failed to dream up a garden:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass-panel">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-sage-500 rounded-full flex items-center justify-center text-white">
            <Sprout size={24} />
          </div>
          <h1 className="text-2xl font-bold text-sage-900 tracking-tight">Garden Dreamer</h1>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-sage-700">
          <a href="#" className="hover:text-sage-900 transition-colors">Inspiration</a>
          <a href="#" className="hover:text-sage-900 transition-colors">My Gardens</a>
          <a href="#" className="hover:text-sage-900 transition-colors">Plant Guide</a>
        </nav>
      </header>

      <main className="flex-1 pt-24 pb-12 px-6 max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <section className="relative py-12 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase text-sage-600 bg-sage-100 rounded-full">
              AI-Powered Sanctuary Design
            </span>
            <h2 className="text-5xl md:text-7xl font-bold text-sage-900 mb-6 leading-[1.1]">
              Dream your perfect <br />
              <span className="text-earth-500 italic">outdoor sanctuary</span>
            </h2>
            <p className="text-lg text-sage-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Describe your space, your style, and your climate. Our AI will craft a personalized 
              garden plan with plant selections, layout ideas, and care guides.
            </p>
          </motion.div>

          {/* Dream Input */}
          <motion.form 
            onSubmit={handleDream}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="max-w-3xl mx-auto relative group"
          >
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your dream garden... (e.g., A small sunny balcony with aromatic herbs and a cozy seating area)"
                className="w-full h-32 p-6 pr-32 rounded-3xl bg-white border-2 border-sage-100 focus:border-sage-400 focus:ring-4 focus:ring-sage-100 transition-all text-sage-800 placeholder:text-sage-300 resize-none organic-shadow text-lg"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="absolute bottom-4 right-4 px-6 py-3 bg-sage-600 hover:bg-sage-700 disabled:bg-sage-300 text-white rounded-2xl font-semibold flex items-center gap-2 transition-all shadow-lg active:scale-95"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    Dream <Sparkles size={18} />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </section>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {plan && !loading && (
            <motion.section
              key="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="mt-12 space-y-12"
            >
              <div className="text-center">
                <h3 className="text-4xl font-bold text-sage-900 mb-4">{plan.title}</h3>
                <p className="text-xl text-sage-600 max-w-3xl mx-auto italic">"{plan.description}"</p>
              </div>

              {/* Plants Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {plan.plants.map((plant, idx) => (
                  <motion.div
                    key={plant.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-[2rem] overflow-hidden organic-shadow group border border-sage-100"
                  >
                    <div className="h-48 bg-sage-100 relative overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/${plant.name.replace(/\s/g, '')}/600/400`}
                        alt={plant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute bottom-4 left-6 text-white">
                        <h4 className="text-xl font-bold">{plant.name}</h4>
                        <p className="text-xs opacity-80 italic">{plant.scientificName}</p>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <div className="flex items-center gap-2 text-sage-600 mb-1">
                          <Info size={14} />
                          <span className="text-[10px] uppercase font-bold tracking-wider">Why this plant</span>
                        </div>
                        <p className="text-sm text-sage-700 leading-relaxed">{plant.why}</p>
                      </div>
                      <div className="pt-4 border-t border-sage-50">
                        <div className="flex items-center gap-2 text-earth-500 mb-1">
                          <Droplets size={14} />
                          <span className="text-[10px] uppercase font-bold tracking-wider">Care Guide</span>
                        </div>
                        <p className="text-sm text-sage-600 leading-relaxed">{plant.care}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Layout & Tips */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-sage-100 organic-shadow">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-earth-100 text-earth-600 rounded-2xl flex items-center justify-center">
                      <Map size={24} />
                    </div>
                    <h4 className="text-2xl font-bold text-sage-900">Layout Concept</h4>
                  </div>
                  <p className="text-lg text-sage-700 leading-relaxed whitespace-pre-line">
                    {plan.layout}
                  </p>
                </div>

                <div className="bg-sage-900 p-8 md:p-10 rounded-[2.5rem] text-white organic-shadow">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-sage-800 text-sage-300 rounded-2xl flex items-center justify-center">
                      <Sparkles size={24} />
                    </div>
                    <h4 className="text-2xl font-bold">Dreamer's Tips</h4>
                  </div>
                  <ul className="space-y-4">
                    {plan.tips.map((tip, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (idx * 0.1) }}
                        className="flex gap-3 text-sage-200"
                      >
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-earth-400 shrink-0" />
                        <span className="text-base leading-relaxed">{tip}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Empty State / Suggestions */}
        {!plan && !loading && (
          <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Wind />, label: "English Cottage", desc: "Wildflowers, roses, and winding paths." },
              { icon: <Sun />, label: "Mediterranean", desc: "Lavender, olive trees, and terracotta." },
              { icon: <Leaf />, label: "Urban Jungle", desc: "Lush ferns, monsteras, and vertical pots." }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => setInput(item.desc)}
                className="p-8 bg-white rounded-3xl border border-sage-100 text-left hover:border-sage-300 hover:bg-sage-50 transition-all group organic-shadow"
              >
                <div className="w-12 h-12 bg-sage-50 text-sage-500 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-sage-500 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-sage-900 mb-2">{item.label}</h4>
                <p className="text-sm text-sage-600">{item.desc}</p>
              </button>
            ))}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-12 px-6 border-t border-sage-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sage-500 rounded-full flex items-center justify-center text-white">
              <Sprout size={18} />
            </div>
            <span className="font-bold text-sage-900">Garden Dreamer</span>
          </div>
          <p className="text-sm text-sage-500">
            © 2026 Garden Dreamer. Cultivating beauty with AI.
          </p>
          <div className="flex gap-6 text-sage-400">
            <a href="#" className="hover:text-sage-600 transition-colors"><Leaf size={20} /></a>
            <a href="#" className="hover:text-sage-600 transition-colors"><Wind size={20} /></a>
            <a href="#" className="hover:text-sage-600 transition-colors"><Sun size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
