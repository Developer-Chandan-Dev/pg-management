import { Link } from 'react-router-dom'

const PGFooter = () => {
  const getSocialIcon = (icon) => {
    const icons = {
      facebook: '👍',
      twitter: '𝕏',
      linkedin: '💼',
      instagram: '📸'
    }
    return icons[icon] || '🔗'
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/pgs/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors inline-block mb-4">
              Comfort Stay PG
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Experience affordable and comfortable accommodation in Indiranagar, Bangalore with modern facilities and 24/7 security.
            </p>
            <div className="flex gap-4">
              {[
                { icon: 'facebook', href: '#' },
                { icon: 'twitter', href: '#' },
                { icon: 'linkedin', href: '#' },
                { icon: 'instagram', href: '#' }
              ].map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors duration-300"
                >
                  <span className="text-lg">{getSocialIcon(social.icon)}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/pgs/" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/pgs/rooms" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Rooms & Pricing
                </Link>
              </li>
              <li>
                <Link to="/pgs/gallery" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/pgs/facilities" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Facilities
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-white font-semibold mb-4">Information</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/pgs/about" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/pgs/contact-us" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">
                <p className="font-medium text-white mb-1">Address</p>
                100 Feet Road, Indiranagar<br />
                Bangalore, Karnataka
              </li>
              <li className="text-gray-400 text-sm">
                <p className="font-medium text-white mb-1">Phone</p>
                <a href="tel:+919876543210" className="hover:text-blue-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="text-gray-400 text-sm">
                <p className="font-medium text-white mb-1">Email</p>
                <a href="mailto:info@comfortstaypg.com" className="hover:text-blue-400 transition-colors">
                  info@comfortstaypg.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8"></div>

        {/* Operating Hours */}
        <div className="mb-8 pb-8 border-b border-gray-800">
          <h4 className="text-white font-semibold mb-4">Working Hours</h4>
          <p className="text-gray-400 text-sm">
            Monday - Sunday: 9:00 AM - 9:00 PM
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Comfort Stay PG. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default PGFooter
