import { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import ContactInfo from '@/components/ContactInfo'
import { MapPin } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact Us | Get in Touch',
  description: 'Contact our team for inquiries, quotes, or technical support. We\'re here to help with your cocopeat needs.',
}

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-in">
              Contact <span className="text-gradient">Us</span>
            </h1>
            <p className="text-xl text-foreground/70 mb-8 slide-in-up" style={{ animationDelay: '0.2s' }}>
              Get in touch with our team for inquiries, quotes, or technical support
            </p>
            <p className="text-foreground/60 max-w-2xl mx-auto slide-in-up" style={{ animationDelay: '0.4s' }}>
              We&apos;re here to help you find the perfect cocopeat solution for your agricultural needs. 
              Our experts are ready to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
              <MapPin className="h-4 w-4" />
              <span>Our Location</span>
            </div>
            <h2 className="text-4xl font-serif font-bold mb-4">
              Find Us on the Map
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Visit our production center or get directions to our facility
            </p>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl overflow-hidden shadow-floating">
              {/* Map Container */}
              <div className="aspect-[16/9] bg-gradient-to-br from-primary/10 to-accent/10 relative overflow-hidden">
                {/* Map Visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center animate-float">
                      <MapPin className="h-16 w-16 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Our Production Center</h3>
                    <p className="text-foreground/60">
                      Jakarta, Indonesia
                    </p>
                  </div>
                </div>

                {/* Map Controls */}
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button className="bg-white px-3 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    +
                  </button>
                  <button className="bg-white px-3 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    -
                  </button>
                </div>
              </div>

              {/* Map Info */}
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Address</h4>
                    <p className="text-foreground/60 text-sm">
                      Indonesia Cocopeat Production Center<br />
                      Jl. BDN No.34/66, RT.001/RW.6<br />
                      Jatiwaringin, Kec. Pd. Gede, Kota Bks, Jawa Barat 17411
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Coordinates</h4>
                    <p className="text-foreground/60 text-sm">
                      6.2088° S, 106.8456° E<br />
                      WIB Timezone (UTC+7)
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Get Directions</h4>
                    <a
                      href="https://maps.app.goo.gl/EghBt6StbyDoaqbr6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all"
                    >
                      Open in Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-foreground/70">
                Common questions about our products and services
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: 'What is the minimum order quantity?',
                  answer: 'Minimum order varies by product. For cocopeat blocks, it\'s 1 pallet (100 blocks). For loose cocopeat, minimum is 50 bags. Contact us for specific MOQs.',
                },
                {
                  question: 'Do you provide samples?',
                  answer: 'Yes, we provide free samples for qualified businesses. Please contact our sales team with your requirements to arrange sample shipment.',
                },
                {
                  question: 'What are your shipping terms?',
                  answer: 'We offer FOB, CIF, and DAP terms depending on destination. Our logistics team will provide the best shipping solution for your needs.',
                },
                {
                  question: 'Can you customize products?',
                  answer: 'Absolutely! We can customize pH levels, EC values, particle sizes, and packaging according to your specific requirements.',
                },
                {
                  question: 'What is your lead time?',
                  answer: 'Standard lead time is 7-14 days for ready stock products. Custom orders may require 14-21 days. Express production is available.',
                },
              ].map((faq, index) => (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl p-6 shadow-soft hover:shadow-md transition-shadow animate-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                  <p className="text-foreground/60">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12 pt-8 border-t border-border">
              <p className="text-foreground/60 mb-4">Still have questions?</p>
              <a
                href="mailto:info@anakrantautigaputra.com"
                className="text-primary font-semibold hover:underline"
              >
                Email us directly →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}