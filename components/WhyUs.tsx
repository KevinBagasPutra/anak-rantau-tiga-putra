'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle, Award, Users, Leaf, Globe, Shield } from 'lucide-react'
import Link from 'next/link'

const features = [
  {
    icon: Leaf,
    title: '100% Organic & Sustainable',
    description: 'Certified organic production with zero chemical additives.',
  },
  {
    icon: Award,
    title: 'ISO Certified Production',
    description: 'International quality standards for consistent excellence.',
  },
  {
    icon: Users,
    title: 'Customized Solutions',
    description: 'Tailored products for your specific agricultural needs.',
  },
  {
    icon: Shield,
    title: 'Expert Technical Support',
    description: 'Dedicated team for guidance and after-sales support.',
  },
  {
    icon: Globe,
    title: 'Global Logistics Network',
    description: 'Efficient worldwide shipping and delivery.',
  },
  {
    icon: CheckCircle,
    title: 'Quality Guarantee',
    description: 'Premium products backed by our satisfaction guarantee.',
  },
]

export default function WhyUs() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
                <span>Why Choose Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                <span className="text-gradient">Why Us?</span>
              </h2>
              <p className="text-xl text-foreground/70 leading-relaxed">
                PT ANAK RANTAU TIGA PUTRA produces a wide range of cocofiber and coconut coir powder 
                (cocopeat) products. For over 5 years, we have been a trusted partner to provide the 
                best quality cocopeat to agricultural and horticultural businesses worldwide.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="group"
                >
                  <div className="flex items-start space-x-3 p-4 rounded-xl hover:bg-white/50 transition-all duration-300">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-foreground/60">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link
                href="/products"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all hover:scale-105 shadow-lg text-center"
              >
                View Products
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-white text-foreground rounded-full font-semibold hover:bg-muted transition-all hover:scale-105 border border-border shadow-md text-center"
              >
                Get Free Consultation
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative z-10">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                {/* Placeholder for production facility image */}
                <div className="w-full h-full bg-gradient-to-br from-secondary/20 to-accent/20 flex flex-col items-center justify-center p-8">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-8 animate-float">
                    <Leaf className="h-16 w-16 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-center">Our Production Facility</h3>
                  <p className="text-foreground/60 text-center">
                    State-of-the-art sustainable production with capacity of 10,000+ tons annually
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/10 rounded-3xl -z-10"
            />

            {/* Stats Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -right-4 top-1/4 bg-white rounded-xl p-4 shadow-xl border border-border"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10K+</div>
                <div className="text-sm font-medium">Tons/Year</div>
                <div className="text-xs text-foreground/50">Production Capacity</div>
              </div>
            </motion.div>

            {/* Quality Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 1, type: "spring" }}
              className="absolute -left-4 bottom-1/4 bg-white rounded-xl p-4 shadow-xl border border-border"
            >
              <div className="text-center">
                <Award className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                <div className="text-sm font-medium">ISO Certified</div>
                <div className="text-xs text-foreground/50">Quality Standard</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-20 pt-12 border-t border-border/50"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-serif font-bold mb-2">Trusted By Global Partners</h3>
            <p className="text-foreground/60">Serving agricultural businesses worldwide</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Large Scale Farms', count: '500+' },
              { label: 'Greenhouses', count: '300+' },
              { label: 'Nurseries', count: '200+' },
              { label: 'Export Partners', count: '50+' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.3 + index * 0.1 }}
                className="text-center p-4"
              >
                <div className="text-3xl font-bold text-primary mb-2">{item.count}</div>
                <div className="text-sm font-medium text-foreground/70">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}