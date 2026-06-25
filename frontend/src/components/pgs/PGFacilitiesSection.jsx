const PGFacilitiesSection = () => {
  const amenities = [
    "High-Speed WiFi",
    "Daily Housekeeping",
    "Laundry Service",
    "CCTV Surveillance",
    "RO Drinking Water",
    "Power Backup",
    "Lift Facility",
    "Parking Area",
    "Geyser",
    "Attached Bathrooms",
    "Security Guard",
    "Healthy Food"
  ]

  const whyChooseUs = [
    {
      title: "Prime Location",
      description: "Located near metro stations, IT parks, colleges, and shopping areas."
    },
    {
      title: "Hygienic Food",
      description: "Fresh breakfast, lunch, and dinner prepared daily."
    },
    {
      title: "Safe Environment",
      description: "24/7 CCTV surveillance and secure entry."
    },
    {
      title: "Comfortable Living",
      description: "Fully furnished rooms designed for students and professionals."
    }
  ]

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Amenities */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
            Amenities We Offer
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                <span className="text-2xl">🏠</span>
                <span className="text-gray-900 font-medium">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
            Why Choose Us
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PGFacilitiesSection
