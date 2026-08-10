import { motion } from 'motion/react';
import { Zap, Shield, RefreshCw, Globe2, Code2, Rocket } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
    title: 'Instant Updates',
    description: 'Changes made in AI Studio reflect on your live site within minutes via Cloudflare\'s rapid build system.'
  },
  {
    icon: <RefreshCw className="w-6 h-6 text-blue-500" />,
    title: 'Continuous Integration',
    description: 'No manual file copying. Your GitHub repository serves as the single source of truth for your application.'
  },
  {
    icon: <Globe2 className="w-6 h-6 text-green-500" />,
    title: 'Global Edge Network',
    description: 'Cloudflare Pages serves your Vite-built assets from data centers closest to your users for minimal latency.'
  },
  {
    icon: <Code2 className="w-6 h-6 text-indigo-500" />,
    title: 'Modern Stack',
    description: 'Built on React, Vite, and Tailwind CSS. The standard for fast, maintainable frontend applications.'
  },
  {
    icon: <Shield className="w-6 h-6 text-slate-500" />,
    title: 'Secure by Default',
    description: 'Automatic HTTPS, DDoS protection, and secure GitHub integrations keep your app safe out of the box.'
  },
  {
    icon: <Rocket className="w-6 h-6 text-orange-500" />,
    title: 'Zero Config Deployment',
    description: 'Cloudflare automatically detects Vite projects and configures the build settings (npm run build, dist).'
  }
];

export default function Features() {
  return (
    <section className="py-24 border-y border-slate-800/50 relative z-10 bg-[#020617]/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why use this workflow?</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">Experience the fastest path from natural language generation to a globally distributed web application.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 shadow-xl hover:bg-slate-800/50 transition-colors"
            >
              <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
