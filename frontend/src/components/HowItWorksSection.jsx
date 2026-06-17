import React from 'react'
import { howItWorksSectionData } from '../data/howItWorksSectionData'

const HowItWorksSection = () => {
  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {howItWorksSectionData.title}
          </h2>
          <div className="w-16 h-1 bg-[#f37141] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSectionData.steps.map((step, index) => (
            <div key={step.id} className="relative">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#f37141] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-md">
                  {step.number}
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {index < howItWorksSectionData.steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#f37141] to-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
