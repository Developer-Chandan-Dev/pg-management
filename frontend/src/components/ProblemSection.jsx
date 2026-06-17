import React from 'react'
import { problemSectionData } from '../data/problemSectionData'

const ProblemSection = () => {
  return (
    <section className="w-full py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {problemSectionData.title}
          </h2>
          <p className="text-lg text-gray-600">
            {problemSectionData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problemSectionData.problems.map((problem) => (
            <div
              key={problem.id}
              className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-gray-50 to-white"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl flex-shrink-0">{problem.icon}</span>
                <p className="text-gray-700 leading-relaxed">
                  {problem.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProblemSection
