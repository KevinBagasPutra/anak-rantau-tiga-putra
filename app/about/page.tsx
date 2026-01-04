import { Metadata } from 'next'
import Values from '@/components/Values'
import Stats from '@/components/Stats'
import { Leaf, Target, Users, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | PT ANAK RANTAU TIGA PUTRA',
  description: 'Leading the way in sustainable cocopeat production since 2018. Our mission, values, and journey.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-in">
              About <span className="text-gradient">PT ANAK RANTAU TIGA PUTRA</span>
            </h1>
            <p className="text-xl text-foreground/70 mb-8 slide-in-up" style={{ animationDelay: '0.2s' }}>
              Leading the way in sustainable cocopeat production since 2018
            </p>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto slide-in-up" style={{ animationDelay: '0.4s' }}>
              Transforming coconut waste into valuable agricultural resources while promoting environmental stewardship
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4 slide-in-left">
                <Leaf className="h-4 w-4" />
                <span>Our Journey</span>
              </div>
              <h2 className="text-4xl font-serif font-bold slide-in-left" style={{ animationDelay: '0.1s' }}>
                Our Story
              </h2>
              <div className="space-y-4 text-foreground/70 slide-in-left" style={{ animationDelay: '0.2s' }}>
                <p>
                  Founded in 2018, PT ANAK RANTAU TIGA PUTRA began with a simple mission: to transform coconut waste into 
                  valuable agricultural resources. Starting as a small operation in Indonesia&apos;s coconut heartland, 
                  we&apos;ve grown to become a trusted global supplier of premium cocopeat products.
                </p>
                <p>
                  Our name reflects our commitment to innovation and tradition - &quot;Anak Rantau&quot; meaning those who 
                  venture out to bring value back to their roots.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl slide-in-right">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="h-20 w-20 text-primary mx-auto mb-4" />
                    <p className="text-lg font-medium">Global Cocopeat Production</p>
                    <p className="text-sm text-foreground/60">Since 2018</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary/10 rounded-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                <div className="w-full h-full bg-gradient-to-tr from-secondary/20 to-accent/20 flex items-center justify-center">
                  <Target className="h-32 w-32 text-secondary" />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-medium mb-4">
                <Target className="h-4 w-4" />
                <span>Our Purpose</span>
              </div>
              <h2 className="text-4xl font-serif font-bold">
                Our Mission
              </h2>
              <div className="space-y-4 text-foreground/70">
                <p>
                  To provide sustainable, high-quality cocopeat solutions that enhance agricultural productivity 
                  while promoting environmental stewardship.
                </p>
                <p>
                  We believe in creating value from natural resources without compromising the health of our planet. 
                  Every product we create is a step toward a more sustainable agricultural future.
                </p>
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-bold mb-4">Our Approach</h3>
                <div className="grid grid-cols-2 gap-4">
                  {['Sustainable Sourcing', 'Quality Control', 'Innovation', 'Customer Partnership'].map((item) => (
                    <div key={item} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <Values />

      {/* Stats */}
      <Stats />

      {/* Team Philosophy */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium mb-6">
              <Users className="h-4 w-4" />
              <span>Our Philosophy</span>
            </div>
            <h2 className="text-4xl font-serif font-bold mb-6">
              People & Planet First
            </h2>
            <p className="text-xl text-foreground/70 leading-relaxed">
              We measure our success not just by our growth, but by the positive impact we create 
              for our customers, communities, and the environment. Every ton of cocopeat we produce 
              represents a step toward a more sustainable agricultural ecosystem.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}