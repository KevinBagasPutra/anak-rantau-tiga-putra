'use client'

import { useState, useEffect } from 'react'
import { X, Truck, Globe, Shield } from 'lucide-react'

const announcements = [
  {
    icon: Truck,
    text: 'Free shipping for orders above $500',
    color: 'text-blue-500',
  },
  {
    icon: Globe,
    text: 'Worldwide delivery available to 50+ countries',
    color: 'text-emerald-500',
  },
  {
    icon: Shield,
    text: 'ISO Certified Quality Guarantee',
    color: 'text-amber-500',
  },
]

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  if (!isVisible) return null

  const current = announcements[currentAnnouncement]

  return (
    <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-2 px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:250px_250px]" 
          style={{ animation: 'shimmer 2s infinite' }}
        />
      </div>

      <div className="container relative z-10">
        <div className="flex items-center justify-center">
          <div className="flex-1 flex items-center justify-center space-x-4">
            <div 
              key={currentAnnouncement}
              className="flex items-center space-x-2 animate-in"
            >
              <current.icon className={`h-4 w-4 ${current.color}`} />
              <span className="text-sm font-medium">
                {current.text}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            className="ml-4 p-1 hover:bg-white/20 rounded transition-colors"
            aria-label="Close announcement"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/30">
          <div 
            key={currentAnnouncement}
            className="h-full bg-white animate-progress"
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes progress {
          0% {
            width: 100%;
          }
          100% {
            width: 0%;
          }
        }
        .animate-progress {
          animation: progress 5s linear forwards;
        }
        .animate-in {
          animation: animate-in 0.3s ease-out;
        }
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}