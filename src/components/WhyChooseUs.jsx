import { 
  Layers, 
  Clock, 
  TrendingUp, 
  MapPin,
  CheckCircle,
  ArrowRight 
} from 'lucide-react'

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: Layers,
      title: "All-in-One Solution",
      headline: "One System, Endless Possibilities",
      description: "Instead of managing multiple vendors and platforms, you get everything you need in one integrated system. Our AI-powered approach ensures all your marketing efforts work together seamlessly, creating a compound effect that amplifies your results.",
      features: [
        "Integrated marketing ecosystem",
        "Seamless data flow between tools",
        "Unified reporting and analytics",
        "Single point of contact"
      ]
    },
    {
      icon: Clock,
      title: "Time Freedom",
      headline: "Get Your Life Back",
      description: "Running a small business shouldn't mean working around the clock on marketing tasks. Our AI handles the heavy lifting – creating content, responding to leads, managing campaigns, and analyzing performance.",
      features: [
        "Automated content creation",
        "24/7 lead response",
        "Hands-off campaign management",
        "40+ hours saved per month"
      ]
    },
    {
      icon: TrendingUp,
      title: "Better Results, Lower Costs",
      headline: "Maximum ROI, Minimum Investment",
      description: "Traditional marketing agencies charge premium prices for basic services. We leverage AI to deliver superior results at a fraction of the cost. Our intelligent systems continuously optimize your campaigns.",
      features: [
        "150% average lead increase",
        "60% lower costs than agencies",
        "Continuous optimization",
        "Measurable ROI tracking"
      ]
    },
    {
      icon: MapPin,
      title: "Local Expertise, Global Technology",
      headline: "The Best of Both Worlds",
      description: "We understand the unique challenges facing local and niche businesses. Our AI is trained specifically for small business success, combining cutting-edge technology with deep knowledge of local markets.",
      features: [
        "Local market understanding",
        "Industry-specific AI training",
        "Community-focused strategies",
        "Personalized approach"
      ]
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Small Businesses Choose{' '}
            <span className="text-blue-600">RW Digital Agency</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're not just another marketing agency. We're your growth partner, 
            combining cutting-edge AI technology with deep small business expertise.
          </p>
        </div>

        {/* Hero Image Section */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative order-2 lg:order-1">
                <img 
                  src="/digital-marketing-tools.jpg" 
                  alt="Digital marketing tools and technology" 
                  className="w-full h-auto rounded-xl shadow-lg"
                />
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 blur-2xl"></div>
              </div>
              <div className="space-y-6 order-1 lg:order-2">
                <h3 className="text-3xl font-bold text-gray-900">
                  Cutting-Edge Technology Stack
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our comprehensive suite of AI-powered marketing tools works across all platforms 
                  and devices to ensure your business reaches customers wherever they are. From 
                  desktop analytics to mobile engagement, we've got every touchpoint covered.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our integrated approach means all your marketing channels work together seamlessly, 
                  creating a unified customer experience that drives better results and higher ROI 
                  for your business.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="space-y-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            const isEven = index % 2 === 0
            
            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  isEven ? '' : 'lg:grid-flow-col-dense'
                }`}
              >
                {/* Content */}
                <div className={`space-y-6 ${isEven ? '' : 'lg:col-start-2'}`}>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-xl">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{benefit.title}</h3>
                      <h4 className="text-xl font-semibold text-blue-600">{benefit.headline}</h4>
                    </div>
                  </div>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {benefit.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual */}
                <div className={`${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                  <div className="relative">
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                      {/* Dynamic content based on benefit type */}
                      {benefit.title === "All-in-One Solution" && (
                        <div className="space-y-4">
                          <h5 className="font-semibold text-gray-900 mb-4">Integrated Marketing Stack</h5>
                          <div className="grid grid-cols-2 gap-3">
                            {['SEO Content', 'Social Media', 'Email Marketing', 'Lead Management', 'Analytics', 'Reputation', 'Chatbots', 'SMS Campaigns'].map((tool, i) => (
                              <div key={i} className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium text-center">
                                {tool}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {benefit.title === "Time Freedom" && (
                        <div className="space-y-4">
                          <h5 className="font-semibold text-gray-900 mb-4">Time Saved Per Month</h5>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Content Creation</span>
                              <span className="font-bold text-blue-600">15 hrs</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Social Media Management</span>
                              <span className="font-bold text-blue-600">12 hrs</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Lead Follow-up</span>
                              <span className="font-bold text-blue-600">10 hrs</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Campaign Management</span>
                              <span className="font-bold text-blue-600">8 hrs</span>
                            </div>
                            <div className="border-t pt-3 flex justify-between items-center font-bold">
                              <span className="text-gray-900">Total Time Saved</span>
                              <span className="text-green-600 text-xl">45 hrs</span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {benefit.title === "Better Results, Lower Costs" && (
                        <div className="space-y-4">
                          <h5 className="font-semibold text-gray-900 mb-4">ROI Comparison</h5>
                          <div className="space-y-4">
                            <div className="bg-red-50 p-4 rounded-lg">
                              <div className="text-sm text-gray-600 mb-1">Traditional Agency</div>
                              <div className="text-2xl font-bold text-red-600">$5,000/mo</div>
                              <div className="text-sm text-gray-600">Limited results</div>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg">
                              <div className="text-sm text-gray-600 mb-1">RW Digital Agency</div>
                              <div className="text-2xl font-bold text-green-600">$2,000/mo</div>
                              <div className="text-sm text-gray-600">150% better results</div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {benefit.title === "Local Expertise, Global Technology" && (
                        <div className="space-y-4">
                          <h5 className="font-semibold text-gray-900 mb-4">Local Business Success</h5>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-blue-600">200+</div>
                              <div className="text-sm text-gray-600">Local Businesses</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-600">95%</div>
                              <div className="text-sm text-gray-600">Success Rate</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-600">50+</div>
                              <div className="text-sm text-gray-600">Industries</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-orange-600">4.9★</div>
                              <div className="text-sm text-gray-600">Avg Rating</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Background decoration */}
                    <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-10 blur-2xl"></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

