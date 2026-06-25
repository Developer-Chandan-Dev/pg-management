const PGTestimonialsSection = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      rating: 5,
      review: "The rooms are clean and well-maintained. Food quality is excellent, and the location is perfect for working professionals."
    },
    {
      name: "Priya Singh",
      rating: 5,
      review: "Affordable rent, friendly staff, and all facilities are available. Highly recommended."
    }
  ]

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(rating)].map((_, i) => (
          <span key={i} className="text-yellow-400">⭐</span>
        ))}
      </div>
    )
  }

  return (
    <section className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Residents Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8">
              <div className="mb-4">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                "{testimonial.review}"
              </p>
              <p className="text-gray-900 font-bold text-lg">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PGTestimonialsSection
