import { useState } from 'react'

const PGGalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    'Building Exterior',
    'Reception Area',
    'Rooms',
    'Washrooms',
    'Dining Hall',
    'Common Area',
    'Parking Area'
  ]

  const images = [
    { id: 1, category: 'Building Exterior', title: 'Front View', url: '🏢' },
    { id: 2, category: 'Reception Area', title: 'Reception', url: '🛋️' },
    { id: 3, category: 'Rooms', title: 'Double Bed Room', url: '🛏️' },
    { id: 4, category: 'Rooms', title: 'Triple Bed Room', url: '🛏️' },
    { id: 5, category: 'Washrooms', title: 'Bathroom', url: '🚿' },
    { id: 6, category: 'Dining Hall', title: 'Dining Area', url: '🍽️' },
    { id: 7, category: 'Common Area', title: 'Study Room', url: '📚' },
    { id: 8, category: 'Parking Area', title: 'Parking Lot', url: '🚗' }
  ]

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory)

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Our Property
          </h1>
          <p className="text-lg text-gray-600">
            Browse images of our rooms, dining area, common spaces, and facilities.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="w-full py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="w-full py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-6xl">
                  {image.url}
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-500 mb-1">{image.category}</p>
                  <h3 className="font-semibold text-gray-900">{image.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PGGalleryPage
