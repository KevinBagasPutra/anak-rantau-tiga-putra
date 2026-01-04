import { Metadata } from 'next'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Products | Premium Cocopeat Solutions',
  description: 'Browse our premium cocopeat products in various forms for all agricultural needs.',
}

const products = [
  {
    id: 1,
    name: 'Cocopeat Blocks',
    description: 'Compressed cocopeat blocks that expand 5x when hydrated. Perfect for storage and transportation.',
    iconName: 'Cube',
    specs: [
      { label: 'Size', value: '30×30×15 cm' },
      { label: 'Weight', value: '5 kg (expands to 25L)' },
      { label: 'Packaging', value: '100 blocks/pallet' },
    ],
    color: 'from-blue-500 to-cyan-500',
    features: ['5x Expansion', 'Easy Storage', 'Cost-Effective'],
  },
  {
    id: 2,
    name: 'Loose Cocopeat',
    description: 'Ready-to-use loose cocopeat for immediate application. Ideal for large-scale farming operations.',
    iconName: 'Package',
    specs: [
      { label: 'Packaging', value: '50L bags' },
      { label: 'Moisture', value: '<15%' },
      { label: 'pH Level', value: '5.5-6.5' },
    ],
    color: 'from-emerald-500 to-green-500',
    features: ['Ready to Use', 'High Capacity', 'Consistent Quality'],
  },
  {
    id: 3,
    name: 'Cocopeat Grow Bags',
    description: 'Pre-filled grow bags with optimal cocopeat mixture for horticulture and greenhouse applications.',
    iconName: 'Box',
    specs: [
      { label: 'Sizes', value: '1kg, 5kg, 10kg' },
      { label: 'EC Level', value: '<0.5 mS/cm' },
      { label: 'Drainage', value: 'Excellent' },
    ],
    color: 'from-amber-500 to-orange-500',
    features: ['Pre-filled', 'Optimal Mix', 'Greenhouse Ready'],
  },
  {
    id: 4,
    name: 'Cocopeat Discs & Pellets',
    description: 'Pre-formed discs and pellets for seed starting and seedling propagation with excellent aeration.',
    iconName: 'Layers',
    specs: [
      { label: 'Diameter', value: '25mm, 40mm, 50mm' },
      { label: 'Expansion', value: '5-7x when watered' },
      { label: 'Quantity', value: '1000-5000/pack' },
    ],
    color: 'from-purple-500 to-pink-500',
    features: ['Seed Starting', 'Excellent Aeration', 'Uniform Growth'],
  },
  {
    id: 5,
    name: 'Cocopeat Briquettes',
    description: 'Highly compressed briquettes for maximum expansion ratio and efficient international shipping.',
    iconName: 'Cube',
    specs: [
      { label: 'Size', value: '20×10×5 cm' },
      { label: 'Weight', value: '650g (expands to 9L)' },
      { label: 'Expansion', value: 'Up to 15x' },
    ],
    color: 'from-red-500 to-rose-500',
    features: ['15x Expansion', 'Efficient Shipping', 'Space Saving'],
  },
  {
    id: 6,
    name: 'Premium Enriched Mix',
    description: 'Cocopeat enriched with organic fertilizers, beneficial microbes, and worm castings for premium results.',
    iconName: 'Star',
    specs: [
      { label: 'Additives', value: 'Worm castings, microbes' },
      { label: 'NPK', value: 'Balanced slow-release' },
      { label: 'Usage', value: 'Premium horticulture' },
    ],
    color: 'from-violet-500 to-purple-500',
    features: ['Enriched Formula', 'Beneficial Microbes', 'Premium Results'],
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-in">
              Our <span className="text-gradient">Cocopeat Products</span>
            </h1>
            <p className="text-xl text-foreground/70 mb-8 slide-in-up" style={{ animationDelay: '0.2s' }}>
              Premium quality cocopeat in various forms for all agricultural needs
            </p>
            <p className="text-foreground/60 max-w-2xl mx-auto slide-in-up" style={{ animationDelay: '0.4s' }}>
              Choose from our range of sustainable cocopeat products, each designed for specific 
              agricultural applications and backed by our quality guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions Banner */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-transparent to-accent/10">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-floating">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-4">
                    <div className="h-4 w-4">⚙️</div>
                    <span>Custom Solutions</span>
                  </div>
                  <h2 className="text-3xl font-serif font-bold mb-4">
                    Need Custom Specifications?
                  </h2>
                  <p className="text-foreground/70 mb-6">
                    We can customize cocopeat products according to your specific requirements 
                    for pH, EC, particle size, and packaging. Our technical team will work with 
                    you to develop the perfect solution for your agricultural needs.
                  </p>
                  <div className="space-y-3 mb-8">
                    {[
                      'Custom pH levels (5.0-7.0)',
                      'Specific EC requirements',
                      'Bulk packaging options',
                      'Special particle sizes',
                      'Additive mixing services',
                    ].map((item, index) => (
                      <div key={item} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact?subject=custom-quote"
                    className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:bg-primary/90 transition-all hover:scale-105 shadow-lg"
                  >
                    Request Custom Quote
                    <span className="ml-2">→</span>
                  </Link>
                </div>
                <div className="relative">
                  <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center animate-pulse">
                        <div className="text-4xl">⚙️</div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Customization Services</h3>
                      <p className="text-foreground/60">
                        Tailored to your exact specifications
                      </p>
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-2xl -z-10" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-3xl -z-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Comparison */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">
              Product <span className="text-gradient">Comparison</span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Choose the right product for your specific application
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-6 font-semibold">Product</th>
                  <th className="text-left p-6 font-semibold">Best For</th>
                  <th className="text-left p-6 font-semibold">Expansion Ratio</th>
                  <th className="text-left p-6 font-semibold">pH Level</th>
                  <th className="text-left p-6 font-semibold">Minimum Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  {
                    product: 'Cocopeat Blocks',
                    bestFor: 'Large-scale farming, Storage efficiency',
                    expansion: '5x',
                    pH: '5.5-6.5',
                    minOrder: '1 pallet (100 blocks)',
                  },
                  {
                    product: 'Loose Cocopeat',
                    bestFor: 'Immediate use, Bulk applications',
                    expansion: 'N/A',
                    pH: '5.5-6.5',
                    minOrder: '50 bags',
                  },
                  {
                    product: 'Grow Bags',
                    bestFor: 'Greenhouses, Horticulture',
                    expansion: 'N/A',
                    pH: '5.5-6.2',
                    minOrder: '100 bags',
                  },
                  {
                    product: 'Discs & Pellets',
                    bestFor: 'Seed starting, Nurseries',
                    expansion: '5-7x',
                    pH: '5.5-6.0',
                    minOrder: '1000 pieces',
                  },
                  {
                    product: 'Briquettes',
                    bestFor: 'International shipping, Space saving',
                    expansion: '15x',
                    pH: '5.5-6.5',
                    minOrder: '500 briquettes',
                  },
                ].map((item, index) => (
                  <tr key={item.product} className="hover:bg-muted/50 transition-colors">
                    <td className="p-6 font-semibold">{item.product}</td>
                    <td className="p-6">{item.bestFor}</td>
                    <td className="p-6">{item.expansion}</td>
                    <td className="p-6">{item.pH}</td>
                    <td className="p-6">{item.minOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Transform Your Agriculture?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust our premium cocopeat products for 
              sustainable and productive agriculture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary rounded-full font-bold hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
              >
                Get Free Sample
              </Link>
              <Link
                href="/contact?subject=bulk-order"
                className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white border-2 border-white rounded-full font-bold hover:bg-white/10 transition-all hover:scale-105"
              >
                Bulk Order Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}