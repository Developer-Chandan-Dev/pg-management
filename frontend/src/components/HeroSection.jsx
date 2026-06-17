import React from 'react'

const HeroSection = () => {
  return (
    <section className="w-full min-h-screen md:h-[550px] flex flex-col md:flex-row items-center relative bg-[#f9f9f9] pt-8 md:pt-0">
      <div className="w-full md:w-[65%] px-4 sm:px-6 lg:px-12 py-8 md:py-14 h-full flex items-center">
        <div className="space-y-6 w-full max-w-[550px]">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
            Bring Your PG Online in Minutes
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Create a professional PG website, show live room availability, and receive inquiries directly from students and working professionals.
          </p>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            No technical skills required. Manage rooms, beds, photos, pricing, and inquiries from a single dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button className="px-6 py-2 bg-[#f37141] text-white text-sm sm:text-base font-medium rounded-lg hover:bg-[#e8621f] transition-colors cursor-pointer">
              Check Availability
            </button>
            <a href="#" className="px-2 py-2 text-sm sm:text-base text-[#f37141] hover:underline font-medium cursor-pointer">
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-[35%] h-64 md:h-full bg-gradient-to-br from-[#f37141] to-[#e8621f] relative flex items-center justify-center md:static">
        <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-[500px] md:h-[500px] bg-white/20 rounded-3xl backdrop-blur-sm flex flex-col items-center justify-center p-4">
          <button className="px-4 sm:px-5 py-2 sm:py-3 bg-white text-[#f37141] text-xs sm:text-sm font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
            Active 2k Members
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
