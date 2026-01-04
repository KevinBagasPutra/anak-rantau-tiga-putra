'use client'

import { MapPin, Phone, Mail, Clock, MessageCircle, Globe } from 'lucide-react'
import Link from 'next/link'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    details: [
      'Indonesia Cocopeat Production Center',
      'Jl. BDN No.34/66, RT.001/RW.6',
      'Jatiwaringin, Kec. Pd. Gede, Kota Bks, Jawa Barat 17411',
    ],
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Phone,
    title: 'Phone Number',
    details: [
      '+62 896 6666 4656',
      '+62 822 8580 8306',
    ],
    color: 'text-green-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: Mail,
    title: 'Email Address',
    details: [
      'info@anakrantautigaputra.com',
      'kevinbagasputra@gmail.com',
    ],
    color: 'text-red-500',
    bgColor: 'bg-red-50',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: [
      'Monday - Friday: 8:00 AM - 5:00 PM',
      'Saturday: 9:00 AM - 2:00 PM',
      'Sunday: Closed',
    ],
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
]

const quickActions = [
  {
    icon: MessageCircle,
    label: 'WhatsApp Chat',
    description: 'Instant response',
    href: 'https://wa.me/628966664656',
    color: 'bg-[#25D366]',
  },
  {
    icon: Mail,
    label: 'Quick Email',
    description: '24-hour response',
    href: 'mailto:sales@anakrantautigaputra.com',
    color: 'bg-[#EA4335]',
  },
  {
    icon: Phone,
    label: 'Call Now',
    description: 'Office hours',
    href: 'tel:+6289666664656',
    color: 'bg-[#3B82F6]',
  },
]

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold mb-3">Get in Touch</h2>
        <p className="text-foreground/60">
          Reach out to us through any of these channels
        </p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contactInfo.map((info, index) => (
          <div
            key={info.title}
            className="bg-white rounded-xl p-5 shadow-soft hover:shadow-md transition-shadow hover:scale-[1.02] transform transition-transform animate-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start space-x-4">
              <div className={`${info.bgColor} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                <info.icon className={`h-6 w-6 ${info.color}`} />
              </div>
              <div>
                <h3 className="font-semibold mb-2">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-foreground/70 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={action.label}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${action.color} rounded-xl p-5 text-white hover:shadow-lg transition-shadow hover:scale-[1.05] transform transition-transform block animate-in`}
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="flex items-center space-x-3 mb-3">
                <action.icon className="h-6 w-6" />
                <div className="font-bold">{action.label}</div>
              </div>
              <p className="text-white/80 text-sm">{action.description}</p>
              <div className="mt-4 text-sm font-medium opacity-90">
                Click to connect →
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Timezone Info */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-5 animate-in" style={{ animationDelay: '0.5s' }}>
        <div className="flex items-center space-x-3 mb-3">
          <Globe className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Timezone Information</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-foreground/60">Our Timezone</div>
            <div className="font-semibold">WIB (UTC+7)</div>
          </div>
          <div>
            <div className="text-sm text-foreground/60">Response Time</div>
            <div className="font-semibold">Within 24 hours</div>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div>
        <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { platform: 'Instagram', color: 'bg-[#E4405F]', href: 'https://instagram.com' },
            { platform: 'Facebook', color: 'bg-[#1877F2]', href: 'https://facebook.com' },
            { platform: 'YouTube', color: 'bg-[#FF0000]', href: 'https://youtube.com' },
            { platform: 'LinkedIn', color: 'bg-[#0A66C2]', href: 'https://linkedin.com' },
          ].map((social, index) => (
            <Link
              key={social.platform}
              href={social.href}
              target="_blank"
              className={`${social.color} px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity animate-in`}
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              {social.platform}
            </Link>
          ))}
        </div>
      </div>

      {/* FAQ Link */}
      <div className="pt-6 border-t border-border animate-in" style={{ animationDelay: '0.6s' }}>
        <div className="text-center">
          <p className="text-foreground/60 mb-2">Have questions?</p>
          <Link
            href="/contact#faq"
            className="text-primary font-semibold hover:underline"
          >
            Check our FAQ section →
          </Link>
        </div>
      </div>
    </div>
  )
}