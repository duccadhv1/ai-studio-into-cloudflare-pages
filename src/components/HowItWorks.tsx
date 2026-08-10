import { motion } from 'motion/react';
import { Bot, Github, Cloud } from 'lucide-react';

const steps = [
  {
    icon: <Bot className="w-8 h-8 text-blue-400" />,
    title: '1. Build in AI Studio',
    description: 'Create your application using Google AI Studio. Let the AI agent generate and iterate on your React codebase.',
  },
  {
    icon: <Github className="w-8 h-8 text-white" />,
    title: '2. Auto-Sync to GitHub',
    description: 'Use the export feature to seamlessly push your entire codebase, including configurations, directly to a GitHub repository.',
  },
  {
    icon: <Cloud className="w-8 h-8 text-orange-400" />,
    title: '3. Deploy on Cloudflare',
    description: 'Cloudflare Pages detects the GitHub update, builds the Vite project, and deploys it to a fast, global edge network automatically.',
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">A continuous, frictionless pipeline from prompt to production.</p>
        </div>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-slate-700 to-orange-500/50 md:-translate-x-1/2 z-0" />
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 relative z-10 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Icon */}
                <div className="absolute left-8 md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center shadow-lg border border-slate-700 z-20">
                  {step.icon}
                </div>

                {/* Content Box */}
                <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
