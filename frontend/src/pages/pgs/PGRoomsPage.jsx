const PGRoomsPage = () => {
  const rooms = [
    {
      type: "2 Sharing Room",
      rent: "₹9,000/month",
      features: ["Two Beds", "Wardrobe", "Study Table", "Attached Washroom", "WiFi Access"]
    },
    {
      type: "3 Sharing Room",
      rent: "₹7,500/month",
      features: ["Three Beds", "Storage Space", "Study Area", "WiFi Access", "Attached Washroom"]
    },
    {
      type: "4 Sharing Room",
      rent: "₹6,000/month",
      features: ["Spacious Layout", "Shared Study Area", "WiFi Access", "Storage Space", "Attached Washroom"]
    }
  ]

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rooms & Pricing
          </h1>
          <p className="text-lg text-gray-600">
            Choose a room that suits your comfort and budget.
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-blue-600 hover:shadow-lg transition-all">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{room.type}</h3>
                <p className="text-3xl font-bold text-blue-600 mb-6">{room.rent}</p>
                
                <h4 className="font-semibold text-gray-900 mb-4">Features:</h4>
                <ul className="space-y-3">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PGRoomsPage
