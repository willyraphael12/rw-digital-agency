import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, Bot, Zap } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="bg-gray-900 shadow-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img 
              src="/logo.jpg" 
              alt="RW Digital Agency Logo" 
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
              Home
            </a>
            <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
              About
            </a>
            <a href="#services" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
              Services
            </a>
            <a href="#portfolio" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
              Portfolio
            </a>
            <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105">
              <Zap className="w-4 h-4 mr-2" />
              Get Free Assessment
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 bg-gray-900">
            <nav className="flex flex-col space-y-4">
              <a
                href="#home"
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#services"
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#portfolio"
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </a>
              <a
                href="#contact"
                className="text-gray-300 hover:text-blue-400 transition-colors duration-200 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-200 mt-4">
                <Zap className="w-4 h-4 mr-2" />
                Get Free Assessment
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

