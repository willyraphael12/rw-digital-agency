import { Button } from '@/components/ui/button.jsx'
import { ArrowRight, Zap, TrendingUp, Clock } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                <Zap className="w-4 h-4 mr-2" />
                AI-Powered Marketing Solutions
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transform Your Business with{' '}
                <span className="text-blue-600 relative">
                  AI-Powered Marketing
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full"></div>
                </span>{' '}
                That Actually Works
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                We build small businesses an all-in-one marketing and sales system, then use cutting-edge AI to run it for you. 
                Save time, reduce costs, and watch your results soar.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2 text-gray-700">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="font-medium">Better Results</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="font-medium">Save Time</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Zap className="w-5 h-5 text-purple-500" />
                <span className="font-medium">Lower Costs</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Get Your Free Marketing Assessment
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg rounded-lg transition-all duration-200">
                See How It Works
              </Button>
            </div>

            {/* Social Proof */}
            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Trusted by 200+ small businesses</p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">150%</div>
                  <div className="text-sm text-gray-600">Avg. Lead Increase</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">40hrs</div>
                  <div className="text-sm text-gray-600">Time Saved/Month</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">4.9★</div>
                  <div className="text-sm text-gray-600">Client Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <img 
              src="/digital-marketing-tools.jpg" 
              alt="Digital Marketing Tools and Devices" 
              className="w-full h-auto rounded-2xl shadow-2xl border border-gray-100"
            />
            {/* Background decorations */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-10 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

