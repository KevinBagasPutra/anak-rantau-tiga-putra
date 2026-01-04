'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Globe, Package, Users } from 'lucide-react'

const stats = [
  {
    icon: TrendingUp,
    value: '5+',
    label: 'Years of Experience',
    description: 'Since 2018',
    color: 'text-blue-500',
  },
  {
    icon: Globe,
    value: '50+',
    label: 'Countries Served',
    description: 'Global reach',
    color: 'text-emerald-500',
  },
  {
    icon: Package,
    value: '10,000+',
    label: 'Tons Produced Annually',
    description: 'Production capacity',
    color: 'text-amber-500',
  },
  {
    icon: Users,
    value: '100%',
    label: 'Customer Satisfaction',
    description: 'Happy clients',
    color: 'text-purple-500',
  },
]

export default function Stats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-20">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 md:p-12 text-white shadow-2xl"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Measuring success through sustainable growth and customer satisfaction
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 * index }}
                className="text-center group"
              >
                <div className="relative inline-block mb-4">
                  <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  {/* Animated ring */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-white/30"
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.1 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                  />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-white/60 text-sm">{stat.description}</div>
              </motion.div>
            ))}
          </div>

          {/* Growth Chart Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-12 pt-8 border-t border-white/20"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold">Annual Growth</h3>
                <p className="text-white/60 text-sm">2018 - Present</p>
              </div>
              <div className="text-2xl font-bold text-accent">+250%</div>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: '85%' } : {}}
                transition={{ delay: 1, duration: 1.5 }}
                className="h-full bg-gradient-to-r from-accent to-yellow-400 rounded-full"
              />
            </div>
            <div className="flex justify-between text-xs text-white/50 mt-2">
              <span>2018</span>
              <span>2020</span>
              <span>2022</span>
              <span>2024</span>
              <span>2026</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}