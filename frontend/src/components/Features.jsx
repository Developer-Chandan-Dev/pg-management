import { Globe, Users, MessageSquare, Image, Wifi, Smartphone } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Globe,
      title: 'Professional PG Website',
      description: 'Get a dedicated webpage for your PG with photos, facilities, pricing, and contact information.'
    },
    {
      icon: Users,
      title: 'Room & Bed Management',
      description: 'Update room availability and occupancy in just a few clicks.'
    },
    {
      icon: MessageSquare,
      title: 'Inquiry Management',
      description: 'Receive inquiries directly from your website and manage them from your dashboard.'
    },
    {
      icon: Image,
      title: 'Photo Gallery',
      description: 'Showcase your rooms, amenities, and property with high-quality images.'
    },
    {
      icon: Wifi,
      title: 'Facility Management',
      description: 'Display WiFi, food, laundry, parking, CCTV, and other amenities.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      description: 'Your PG website works perfectly on phones, tablets, and desktops.'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Everything You Need to Manage Your PG Online
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Powerful tools to showcase your property, manage bookings, and grow your business
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-xl border border-slate-200 hover:border-green-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="mb-5 inline-flex p-3 bg-green-100 rounded-lg group-hover:bg-green-400 group-hover:text-white transition-all">
                  <Icon size={28} className="text-green-600 group-hover:text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
