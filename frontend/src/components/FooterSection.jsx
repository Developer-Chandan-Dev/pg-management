import React from 'react'
import { Link } from 'react-router-dom'
import { footerData } from '../data/footerData'

const FooterSection = () => {
  const getSocialIcon = (icon) => {
    const icons = {
      facebook: '👍',
      twitter: '𝕏',
      linkedin: '💼',
      instagram: '📸'
    }
    return icons[icon] || '🔗'
  }

  return (
    <footer className="w-full bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">{footerData.company.name}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              {footerData.company.description}
            </p>
            <div className="flex gap-4">
              {footerData.social.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  title={social.label}
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-[#f37141] flex items-center justify-center transition-colors duration-300"
                >
                  <span className="text-lg">{getSocialIcon(social.icon)}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerData.links.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith('/') ? (
                      <Link
                        to={item.href}
                        className="text-gray-400 hover:text-[#f37141] transition-colors duration-300 text-sm"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="text-gray-400 hover:text-[#f37141] transition-colors duration-300 text-sm"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="border-t border-gray-800 pt-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p className="text-gray-500 text-sm mb-2">Email</p>
            <a href={`mailto:${footerData.contact.email}`} className="text-white hover:text-[#f37141] transition-colors">
              {footerData.contact.email}
            </a>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-2">Phone</p>
            <a href={`tel:${footerData.contact.phone}`} className="text-white hover:text-[#f37141] transition-colors">
              {footerData.contact.phone}
            </a>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-2">Location</p>
            <p className="text-white">{footerData.contact.address}</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm">
            &copy; 2024 {footerData.company.name}. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="text-gray-400 hover:text-[#f37141] text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-[#f37141] text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection
