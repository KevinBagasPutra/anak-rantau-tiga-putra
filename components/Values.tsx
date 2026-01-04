'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Recycle, Award, Globe, Shield, Zap } from 'lucide-react'

const values = [
  {
    icon: Recycle,
    title: 'Sustainability',
    description: 'Turning waste into valuable resources while minimizing environmental impact.',
    color: 'text-emerald-500',
    delay: 0,
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'Consistent premium products backed by rigorous testing and certifications.',
    color: 'text-amber-500',
    delay: 0.1,
  },
  {
    icon: Globe,
    title: 'Partnership',
    description: 'Building lasting relationships based on trust, transparency, and mutual growth.',
    color: 'text-blue-500',
    delay: 0.2,
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Ethical business practices and honest communication in all interactions.',
    color: 'text-indigo-500',
    delay: 0.3,
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Continuously improving processes and developing new sustainable solutions.',
    color: 'text-purple-500',
    delay: 0.4,
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Contributing to worldwide sustainable agriculture and environmental conservation.',
    color: 'text-cyan-500',
    delay: 0.5,
  },
]

export default function Values() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Our <span className="text-gradient">Core Values</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: value.delay }}
              whileHover={{ scale: 1.03 }}
              className="group"
            >
              <div className="h-full p-8 bg-white rounded-2xl shadow-soft hover:shadow-floating transition-all duration-300 border border-transparent hover:border-primary/10">
                <div className={`w-14 h-14 rounded-xl ${value.color} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className={`h-7 w-7 ${value.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {value.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">
                  {value.description}
                </p>
                <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground/50">Our Commitment</span>
                  <div className="w-8 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Value Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-2xl font-serif font-bold text-foreground/80 mb-6">
              &ldquo;We don&apos;t just sell cocopeat—we cultivate sustainable relationships and grow a greener future together.&rdquo;
            </div>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                ART
              </div>
              <div>
                <div className="font-bold">PT ANAK RANTAU TIGA PUTRA</div>
                <div className="text-sm text-foreground/60">Founding Principle</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}