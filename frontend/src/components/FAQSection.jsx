import React, { useState } from 'react'
import { faqSectionData } from '../data/faqSectionData'

const FAQSection = () => {
  const [expandedId, setExpandedId] = useState(null)

  const toggleAccordion = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {faqSectionData.title}
          </h2>
          <div className="w-16 h-1 bg-[#f37141] mx-auto"></div>
        </div>

        <div className="space-y-4">
          {faqSectionData.faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              <button
                onClick={() => toggleAccordion(faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-800 text-left">
                  {faq.question}
                </h3>
                <span
                  className={`text-2xl text-[#f37141] transition-transform duration-300 ${
                    expandedId === faq.id ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {expandedId === faq.id && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
