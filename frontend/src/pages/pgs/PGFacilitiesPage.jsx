const PGFacilitiesPage = () => {
  const facilities = [
    {
      title: "Internet",
      description: "High-speed WiFi available throughout the property.",
      icon: "📡"
    },
    {
      title: "Food",
      description: "Nutritious breakfast, lunch, and dinner served daily.",
      icon: "🍽️"
    },
    {
      title: "Security",
      description: "24/7 CCTV monitoring and secure entry.",
      icon: "🔒"
    },
    {
      title: "Housekeeping",
      description: "Regular cleaning of rooms and common areas.",
      icon: "🧹"
    },
    {
      title: "Laundry",
      description: "Laundry services available for residents.",
      icon: "👕"
    },
    {
      title: "Power Backup",
      description: "Uninterrupted electricity during outages.",
      icon: "⚡"
    }
  ]

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Facilities & Amenities
          </h1>
          <p className="text-lg text-gray-600">
            We provide all essential amenities to ensure a comfortable and secure stay.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{facility.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {facility.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PGFacilitiesPage
