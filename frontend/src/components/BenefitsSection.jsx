import React from 'react'
import { benefitsSectionData } from '../data/benefitsSectionData'

const BenefitsSection = () => {
  return (
    <section className="w-full py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {benefitsSectionData.title}
          </h2>
          <div className="w-16 h-1 bg-[#f37141] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefitsSectionData.benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="p-8 rounded-xl bg-white border border-gray-200 hover:border-[#f37141] hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="mb-4 flex justify-center">
                <span className="text-5xl">{benefit.icon}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection
