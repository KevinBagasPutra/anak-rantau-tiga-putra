'use client'

import { useState, useEffect } from 'react'
import { Globe, Package, Clock, Shield } from 'lucide-react'
import Link from 'next/link'

const shippingFeatures = [
  {
    icon: Globe,
    title: 'Worldwide Coverage',
    description: 'We ship to over 50 countries with reliable logistics partners.',
  },
  {
    icon: Package,
    title: 'Secure Packaging',
    description: 'Industrial-grade packaging for safe international transport.',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'Efficient logistics ensuring on-time delivery worldwide.',
  },
  {
    icon: Shield,
    title: 'Customs Support',
    description: 'Complete documentation and customs clearance assistance.',
  },
]

export default function Shipping() {
  const [dots, setDots] = useState<Array<{ left: number; top: number }>>([])

  // Inisialisasi dots hanya di client side
  useEffect(() => {
    const generatedDots = Array.from({ length: 20 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
    }))
    setDots(generatedDots)
  }, [])

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        {/* Animated dots - hanya dirender di client */}
        <div className="absolute inset-0 opacity-10">
          {dots.map((dot, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full"
              style={{
                left: `${dot.left}%`,
                top: `${dot.top}%`,
                animation: `float ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main Card */}
          <div className="bg-gradient-to-br from-primary via-primary/90 to-secondary rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Globe className="h-5 w-5 text-white" />
                  <span className="text-white font-medium">Global Shipping</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
                  Ready to Ship <span className="text-accent">Worldwide</span>
                </h2>

                <p className="text-white/90 text-lg leading-relaxed">
                  We offer an international service that covers countries worldwide. Our logistics 
                  network ensures timely delivery to your location, no matter where you are. 
                  Get your sustainable cocopeat delivered directly to your farm or facility.
                </p>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center px-8 py-3 bg-white text-primary rounded-full font-bold hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
                  >
                    Request Shipping Quote
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>

              {/* Right Content - Features */}
              <div className="grid grid-cols-2 gap-4">
                {shippingFeatures.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="glass-effect rounded-2xl p-4 backdrop-blur-sm animate-in"
                    style={{ animationDelay: `${0.7 + index * 0.1}s` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-white mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Process */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <h3 className="text-xl font-bold text-white mb-6 text-center">
                Simple Shipping Process
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { step: '1', title: 'Quote Request', desc: 'Get instant shipping quote' },
                  { step: '2', title: 'Order Confirmation', desc: 'Confirm order & details' },
                  { step: '3', title: 'Production & Packing', desc: 'Quality check & secure packing' },
                  { step: '4', title: 'Delivery', desc: 'Tracked delivery to your location' },
                ].map((process, index) => (
                  <div
                    key={process.step}
                    className="relative animate-in"
                    style={{ animationDelay: `${1.1 + index * 0.1}s` }}
                  >
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="w-8 h-8 rounded-full bg-white text-primary font-bold flex items-center justify-center mx-auto mb-3">
                        {process.step}
                      </div>
                      <h4 className="font-semibold text-white mb-1">
                        {process.title}
                      </h4>
                      <p className="text-white/70 text-sm">
                        {process.desc}
                      </p>
                    </div>
                    {index < 3 && (
                      <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-white/20 transform translate-x-1/2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Shipping Regions */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-soft animate-in" style={{ animationDelay: '1.5s' }}>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-serif font-bold mb-2">
                Major Shipping Regions
              </h3>
              <p className="text-foreground/60">
                We regularly ship to these regions with proven logistics experience
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { region: 'Southeast Asia', time: '3-7 days', highlight: 'Most Popular' },
                { region: 'Middle East', time: '7-14 days', highlight: 'Express Available' },
                { region: 'Europe', time: '14-21 days', highlight: 'Sea Freight' },
                { region: 'Americas', time: '21-30 days', highlight: 'Bulk Shipping' },
              ].map((region, index) => (
                <div
                  key={region.region}
                  className="bg-muted rounded-xl p-5 text-center hover:scale-[1.02] transition-transform animate-in"
                  style={{ animationDelay: `${1.6 + index * 0.1}s` }}
                >
                  <div className="text-lg font-bold text-primary mb-1">
                    {region.region}
                  </div>
                  <div className="text-2xl font-bold mb-2">{region.time}</div>
                  <div className="text-sm font-medium text-foreground/60 mb-3">
                    Average Delivery
                  </div>
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                    {region.highlight}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </section>
  )
}