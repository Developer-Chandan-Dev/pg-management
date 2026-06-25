import { useState } from 'react'

const PGContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    gender: '',
    preferredRoom: '',
    moveInDate: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({
      fullName: '',
      mobileNumber: '',
      gender: '',
      preferredRoom: '',
      moveInDate: '',
      message: ''
    })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600">
            We'd love to help you find the perfect accommodation.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Address */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Comfort Stay PG<br />
                    100 Feet Road, Indiranagar<br />
                    Bangalore, Karnataka
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Phone</h3>
                  <a href="tel:+919876543210" className="text-blue-600 hover:text-blue-700 font-medium">
                    +91 98765 43210
                  </a>
                </div>

                {/* Email */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
                  <a href="mailto:info@comfortstaypg.com" className="text-blue-600 hover:text-blue-700 font-medium">
                    info@comfortstaypg.com
                  </a>
                </div>

                {/* Working Hours */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Working Hours</h3>
                  <p className="text-gray-600">
                    Monday - Sunday<br />
                    9:00 AM - 9:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-2">
              {submitted && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  Thank you for your inquiry! We'll contact you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Your full name"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="+91"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Preferred Room Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Room Type
                  </label>
                  <select
                    name="preferredRoom"
                    value={formData.preferredRoom}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    <option value="">Select Room Type</option>
                    <option value="2-sharing">2 Sharing Room</option>
                    <option value="3-sharing">3 Sharing Room</option>
                    <option value="4-sharing">4 Sharing Room</option>
                  </select>
                </div>

                {/* Move-in Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Move-in Date
                  </label>
                  <input
                    type="date"
                    name="moveInDate"
                    value={formData.moveInDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Any additional information..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Find Us on Google Maps
          </h2>
          <div className="w-full h-96 bg-gray-300 rounded-lg flex items-center justify-center text-gray-600">
            <div className="text-center">
              <p className="text-xl mb-2">🗺️</p>
              <p>Map will be embedded here</p>
              <p className="text-sm text-gray-500 mt-2">Add your Google Maps embed code</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PGContactPage
