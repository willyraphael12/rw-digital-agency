import { 
  FileText, 
  Share2, 
  Video, 
  MessageCircle, 
  BarChart3, 
  Mail, 
  Star,
  ArrowRight 
} from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const Services = ({ onShowBlogPost }) => {
  const services = [
    {
      icon: FileText,
      title: "AI-Powered SEO Blog Posts",
      subtitle: "Content That Converts",
      description: "Our AI creates engaging, search-optimized blog posts that attract your ideal customers and establish your expertise in your industry.",
      color: "blue"
    },
    {
      icon: Share2,
      title: "Social Media Content Automation",
      subtitle: "Never Miss a Post Again",
      description: "Consistent, engaging social media presence across all platforms with AI-generated content that speaks your brand's voice.",
      color: "green"
    },
    {
      icon: Video,
      title: "Short-Form Video Scripts",
      subtitle: "Viral-Ready Video Content",
      description: "Compelling scripts for TikTok, Instagram Reels, and YouTube Shorts that capture attention and drive engagement.",
      color: "purple"
    },
    {
      icon: MessageCircle,
      title: "Smart Chatbot & Missed Call Text Back",
      subtitle: "Never Lose a Lead",
      description: "24/7 customer engagement with intelligent chatbots and automatic text responses to missed calls.",
      color: "orange"
    },
    {
      icon: BarChart3,
      title: "Lead Behavior Analysis",
      subtitle: "Know Your Customers Better",
      description: "Deep insights into how your leads interact with your business, helping you optimize every touchpoint.",
      color: "indigo"
    },
    {
      icon: Mail,
      title: "AI-Crafted Email & SMS Campaigns",
      subtitle: "Messages That Move People",
      description: "Personalized email and SMS campaigns that nurture leads and turn customers into loyal advocates.",
      color: "pink"
    },
    {
      icon: Star,
      title: "AI-Powered Reputation Management",
      subtitle: "Protect and Enhance Your Brand",
      description: "Proactive monitoring and management of your online reputation across all review platforms and social channels.",
      color: "yellow"
    }
  ]

  const getColorClasses = (color) => {
    const colorMap = {
      blue: "bg-blue-50 text-blue-600 border-blue-200",
      green: "bg-green-50 text-green-600 border-green-200",
      purple: "bg-purple-50 text-purple-600 border-purple-200",
      orange: "bg-orange-50 text-orange-600 border-orange-200",
      indigo: "bg-indigo-50 text-indigo-600 border-indigo-200",
      pink: "bg-pink-50 text-pink-600 border-pink-200",
      yellow: "bg-yellow-50 text-yellow-600 border-yellow-200"
    }
    return colorMap[color] || colorMap.blue
  }

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            Your Complete AI Marketing Arsenal
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Seven Powerful Services Working Together as{' '}
            <span className="text-blue-600">One Intelligent System</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stop juggling multiple marketing tools. Our AI-powered ecosystem handles everything from content creation 
            to customer engagement, all working together to amplify your results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl border-2 mb-6 ${getColorClasses(service.color)}`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                
                <h4 className="text-lg font-semibold text-blue-600 mb-4">
                  {service.subtitle}
                </h4>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <div 
                  onClick={index === 0 ? onShowBlogPost : undefined}
                  className={`flex items-center font-medium transition-colors duration-200 ${
                    index === 0 
                      ? 'text-blue-600 group-hover:text-blue-700 cursor-pointer' 
                      : 'text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {index === 0 ? 'Learn More' : 'Coming Soon'}
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            )
          })}
        </div>

        {/* All-in-One System Highlight */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-3xl lg:text-4xl font-bold mb-4">
            The Power is in the Integration
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            While each service is powerful on its own, the real magic happens when they work together. 
            Our AI creates a unified marketing ecosystem where every component amplifies the others.
          </p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-lg transition-all duration-200 transform hover:scale-105">
            See the System in Action
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Services

