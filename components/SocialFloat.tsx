'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle, Mail, Instagram, Facebook, Youtube, Linkedin, X, Share2 } from 'lucide-react'

const socialLinks = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.me/6281234567890',
    color: 'bg-[#25D366]',
    tooltip: 'Chat on WhatsApp',
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:info@anakrantautigaputra.com',
    color: 'bg-[#EA4335]',
    tooltip: 'Send Email',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://instagram.com',
    color: 'bg-[#E4405F]',
    tooltip: 'Follow on Instagram',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://facebook.com',
    color: 'bg-[#1877F2]',
    tooltip: 'Like on Facebook',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    href: 'https://youtube.com',
    color: 'bg-[#FF0000]',
    tooltip: 'Subscribe on YouTube',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    color: 'bg-[#0A66C2]',
    tooltip: 'Connect on LinkedIn',
  },
]

export default function SocialFloat() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-16 right-0 mb-4 flex flex-col items-end space-y-3"
          >
            {socialLinks.map((link, index) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center space-x-2 group"
              >
                <motion.div
                  className="bg-white rounded-lg shadow-lg px-3 py-2 text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  initial={{ x: 10 }}
                  whileHover={{ x: 0 }}
                >
                  {link.tooltip}
                </motion.div>
                <motion.a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`${link.color} w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all`}
                  aria-label={link.label}
                >
                  <link.icon className="h-6 w-6" />
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl ${
          isOpen ? 'bg-primary' : 'bg-gradient-to-br from-primary to-accent'
        }`}
        aria-label="Social media links"
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Share2 className="h-6 w-6" />}
        </motion.div>
      </motion.button>
    </motion.div>
  )
}