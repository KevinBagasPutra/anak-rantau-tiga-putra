'use client'

import { Package, Box, Layers, Star, Filter } from 'lucide-react'
import Link from 'next/link'

interface ProductSpec {
  label: string
  value: string
}

interface ProductCardProps {
  product: {
    id: number
    name: string
    description: string
    iconName: string // Ganti dari icon ke iconName
    specs: ProductSpec[]
    color: string
    features: string[]
  }
}

// Map icon name ke komponen
const iconMap: { [key: string]: React.ComponentType<any> } = {
  'Package': Package,
  'Box': Box,
  'Layers': Layers,
  'Star': Star,
  'Filter': Filter,
}

export default function ProductCard({ product }: ProductCardProps) {
  const IconComponent = iconMap[product.iconName] || Package // Default ke Package jika tidak ditemukan

  return (
    <div className="group h-full">
      <div className="h-full bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-floating transition-all duration-300 border border-transparent hover:border-primary/10">
        {/* Product Header */}
        <div className={`h-40 bg-gradient-to-br ${product.color} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <IconComponent className="h-20 w-20 text-white/90" />
          </div>
          
          {/* Product Badge */}
          <div className="absolute top-4 right-4">
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-white text-sm font-semibold">Premium</span>
            </div>
          </div>
        </div>

        {/* Product Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <p className="text-foreground/60 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          <div className="mb-6">
            <div className="text-sm font-semibold text-foreground/50 mb-2">Key Features:</div>
            <div className="flex flex-wrap gap-2">
              {product.features.map((feature, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Specifications */}
          <div className="space-y-3 mb-6">
            {product.specs.map((spec, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                <span className="text-sm text-foreground/60">{spec.label}:</span>
                <span className="text-sm font-semibold">{spec.value}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href={`/contact?product=${product.id}`}
            className="block w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-center hover:bg-primary/90 transition-all group-hover:scale-105 shadow-md"
          >
            Request Quote
          </Link>
        </div>

        {/* Hover Effect Indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  )
}