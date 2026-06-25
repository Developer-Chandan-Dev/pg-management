const PGAboutPage = () => {
  const achievements = [
    { number: '500+', label: 'Happy Residents' },
    { number: '8+', label: 'Years of Service' },
    { number: '4.8/5', label: 'Average Rating' },
    { number: '100%', label: 'Occupancy Rate' }
  ]

  const values = [
    {
      title: 'Comfort',
      description: 'We prioritize creating a comfortable living environment where residents feel at home.',
      icon: '🏠'
    },
    {
      title: 'Safety',
      description: '24/7 security, CCTV surveillance, and secure access are our top priorities.',
      icon: '🔒'
    },
    {
      title: 'Affordability',
      description: 'Quality accommodation at competitive prices for students and professionals.',
      icon: '💰'
    },
    {
      title: 'Community',
      description: 'We foster a welcoming community where residents build lasting friendships.',
      icon: '👥'
    }
  ]

  const team = [
    {
      name: 'Raj Kumar',
      role: 'Founder & CEO',
      image: '👨‍💼',
      bio: 'With 15+ years in real estate, Raj founded Comfort Stay to revolutionize PG living.'
    },
    {
      name: 'Priya Sharma',
      role: 'Operations Manager',
      image: '👩‍💼',
      bio: 'Ensures smooth operations and exceptional service for all residents.'
    },
    {
      name: 'Vikram Singh',
      role: 'Facilities Head',
      image: '👨‍💼',
      bio: 'Maintains world-class facilities and infrastructure standards.'
    },
    {
      name: 'Anjali Desai',
      role: 'Customer Support Lead',
      image: '👩‍💼',
      bio: 'Dedicated to resolving resident concerns and queries promptly.'
    }
  ]

  return (
    <div className="w-full bg-white">
      {/* Header Section */}
      <section className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Comfort Stay PG
          </h1>
          <p className="text-lg text-gray-600">
            Discover our story, mission, and commitment to excellence in student housing.
          </p>
        </div>
      </section>

      {/* About Hero */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg h-80 flex items-center justify-center text-8xl">
              🏢
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Comfort Stay PG was founded in 2016 with a vision to provide affordable, safe, and comfortable accommodation for students and working professionals in Bangalore.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                What started as a single property with 20 rooms has grown into a trusted housing solution serving over 500 residents annually. We understand the challenges of finding suitable accommodation in a bustling city and have made it our mission to simplify that search.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we're proud to be one of the most sought-after PGs in Indiranagar, known for our exceptional service, well-maintained facilities, and supportive community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">Milestones that define our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl font-bold text-blue-600 mb-3">
                  {achievement.number}
                </div>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide affordable, safe, and comfortable accommodation that empowers students and professionals to pursue their dreams without housing concerns. We are committed to maintaining the highest standards of service and facilities while fostering a supportive community.
              </p>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the most trusted and preferred PG accommodation provider in Bangalore, known for exceptional service, modern facilities, and creating a sense of belonging for every resident. We aspire to expand our reach while maintaining our core values.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Why Choose Comfort Stay PG?</h2>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="text-4xl flex-shrink-0">✅</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Prime Location</h3>
                <p className="text-gray-600">Located in the heart of Indiranagar, close to major IT parks, metro stations, colleges, and shopping centers. Perfect for students and working professionals.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="text-4xl flex-shrink-0">🏆</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">World-Class Facilities</h3>
                <p className="text-gray-600">High-speed WiFi, 24/7 power backup, CCTV surveillance, well-maintained rooms, hygienic food, and regular housekeeping. Everything you need for comfortable living.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="text-4xl flex-shrink-0">💙</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Supportive Community</h3>
                <p className="text-gray-600">We foster a welcoming environment where residents build lasting friendships. Regular community events and activities create a sense of belonging.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="text-4xl flex-shrink-0">💰</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Affordable Pricing</h3>
                <p className="text-gray-600">Quality accommodation at competitive prices. Flexible payment options and transparent pricing with no hidden charges.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="text-4xl flex-shrink-0">🤝</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Responsive Management</h3>
                <p className="text-gray-600">Dedicated support team available 24/7 to address any concerns or requests. We value your feedback and continuously improve our services.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-lg text-gray-600">Meet the dedicated professionals behind Comfort Stay PG</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-6xl">
                  {member.image}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Residents Say</h2>
            <p className="text-lg text-gray-600">Real feedback from our valued residents</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                "Excellent living experience! The rooms are clean, food is tasty, and the staff is very helpful. Highly recommended for anyone looking for affordable and comfortable PG accommodation."
              </p>
              <p className="font-bold text-gray-900">Arjun Patel</p>
              <p className="text-sm text-gray-600">Software Engineer</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                "Great community feel here. I've made amazing friends and the management is very supportive. The location is perfect for my college. Definitely worth it!"
              </p>
              <p className="font-bold text-gray-900">Sneha Gupta</p>
              <p className="text-sm text-gray-600">Engineering Student</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                "Amazing place to stay! Everything is taken care of - from maintenance to food. The WiFi is super fast and security is tight. Very satisfied with my stay."
              </p>
              <p className="font-bold text-gray-900">Rohan Malik</p>
              <p className="text-sm text-gray-600">Finance Professional</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Our Community Today
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience comfortable and affordable living with Comfort Stay PG. Schedule a visit and discover why we're the preferred choice for students and professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/pgs/rooms" className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block">
              Explore Rooms
            </a>
            <a href="/pgs/contact-us" className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-block">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PGAboutPage
