import React from 'react'
import { Globe, BedDouble, MessageSquare, Image, Wifi, Smartphone } from 'lucide-react'
import { featuresSectionData } from '../data/featuresSectionData'

const FeaturesSection = () => {
  const icons = {
    website: Globe,
    rooms: BedDouble,
    inquiry: MessageSquare,
    gallery: Image,
    facility: Wifi,
    mobile: Smartphone
  }

  return (
    <section className="w-full py-20 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {featuresSectionData.title}
          </h2>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            Powerful tools to showcase your property, manage bookings, and grow your business
          </p>
          <div className="w-16 h-1 bg-[#f37141] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresSectionData.features.map((feature, index) => {
            const iconKeys = ['website', 'rooms', 'inquiry', 'gallery', 'facility', 'mobile']
            const IconComponent = icons[iconKeys[index]] || Globe
            
            return (
              <div
                key={feature.id}
                className="group p-8 rounded-xl border border-gray-200 bg-white hover:shadow-lg hover:border-[#f37141] transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="mb-5 inline-flex p-4 bg-orange-100 rounded-lg group-hover:bg-[#f37141] transition-all">
                  <IconComponent size={32} className="text-[#f37141] group-hover:text-white transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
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

export default FeaturesSection
