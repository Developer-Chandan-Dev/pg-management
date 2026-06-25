const PGRoomAvailabilitySection = () => {
  const rooms = [
    {
      type: "2 Sharing Room",
      rent: "₹9,000/month",
      beds: "3",
      features: ["Attached Washroom", "Study Table", "Wardrobe"]
    },
    {
      type: "3 Sharing Room",
      rent: "₹7,500/month",
      beds: "5",
      features: ["Attached Washroom", "Storage Space", "Study Area"]
    },
    {
      type: "4 Sharing Room",
      rent: "₹6,000/month",
      beds: "8",
      features: ["Spacious Room", "Common Study Area", "Wardrobe"]
    }
  ]

  return (
    <section className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Available Rooms
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {rooms.map((room, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{room.type}</h3>
              <p className="text-3xl font-bold text-blue-600 mb-2">{room.rent}</p>
              <p className="text-gray-600 mb-6">Available Beds: <span className="font-semibold">{room.beds}</span></p>
              
              <ul className="space-y-3">
                {room.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700">
                    <span className="text-blue-600">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Book a Visit
          </button>
        </div>
      </div>
    </section>
  )
}

export default PGRoomAvailabilitySection
