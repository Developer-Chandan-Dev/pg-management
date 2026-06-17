import React from 'react'
import { featuresSectionData } from '../data/featuresSectionData'

const FeaturesSection = () => {
  return (
    <section className="w-full py-20 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {featuresSectionData.title}
          </h2>
          <div className="w-16 h-1 bg-[#f37141] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresSectionData.features.map((feature) => (
            <div
              key={feature.id}
              className="p-8 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 hover:border-[#f37141]"
            >
              <div className="mb-4">
                <span className="text-5xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
