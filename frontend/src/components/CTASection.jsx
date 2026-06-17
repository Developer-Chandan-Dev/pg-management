import React from 'react'
import { ctaSectionData } from '../data/ctaSectionData'

const CTASection = () => {
  return (
    <section className="w-full py-20 px-6 bg-gradient-to-r from-[#f37141] to-[#e8621f]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          {ctaSectionData.title}
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-12 leading-relaxed">
          {ctaSectionData.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {ctaSectionData.buttons.map((button) => (
            <button
              key={button.id}
              className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 ${
                button.type === 'primary'
                  ? 'bg-white text-[#f37141] hover:shadow-lg hover:scale-105'
                  : 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#f37141]'
              }`}
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CTASection
