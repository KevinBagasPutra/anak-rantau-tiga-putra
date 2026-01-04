'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Droplets, Leaf, Sprout, Clock, CheckCircle } from 'lucide-react'

const benefits = [
  {
    icon: Droplets,
    title: 'Saves Water',
    description: 'Cocopeat acts like a sponge, providing water to plants over extended periods. Reduces water usage by up to 50%.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Leaf,
    title: 'Saves Fertiliser',
    description: 'Holds and releases nutrients when required. Maximizes fertilizer efficiency and reduces waste significantly.',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
  },
  {
    icon: Sprout,
    title: 'Promotes Healthy Growth',
    description: 'Contains 100% composted cocopeat activated with beneficial microbes for optimal plant health.',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: Clock,
    title: 'Long Lasting Effects',
    description: 'Breaks down very slowly, so benefits last for years without replacement. Sustainable and cost-effective.',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
]

export default function Benefits() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-primary/5 to-white" />
      
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Why Choose Our <span className="text-gradient">Cocopeat?</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Experience the difference with our premium sustainable solutions
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="h-full p-6 md:p-8 bg-white rounded-2xl shadow-soft hover:shadow-floating transition-all duration-300 border border-transparent hover:border-primary/10">
                <div className={`${benefit.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">
                  {benefit.description}
                </p>
                <div className="mt-6 pt-6 border-t border-border/50">
                  <div className="flex items-center text-sm text-foreground/50">
                    <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                    <span>Certified Sustainable</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '5+', label: 'Years Experience' },
                { value: '50+', label: 'Countries Served' },
                { value: '10K+', label: 'Tons Annual Production' },
                { value: '100%', label: 'Organic Products' },
              ].map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2 animate-in" style={{ animationDelay: `${index * 100}ms` }}>
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}