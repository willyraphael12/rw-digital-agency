import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      business: "Johnson's Home Services",
      industry: "Plumbing & HVAC",
      rating: 5,
      quote: "RW Digital Agency transformed our marketing completely. In just three months, our leads increased by 150% and our social media engagement tripled. The best part? I barely have to think about marketing anymore – their AI system handles everything.",
      results: [
        { metric: "Lead Increase", value: "150%" },
        { metric: "Social Engagement", value: "300%" },
        { metric: "Time Saved", value: "40 hrs/mo" }
      ],
      avatar: "SJ"
    },
    {
      name: "Mike Rodriguez",
      business: "Rodriguez Auto Repair",
      industry: "Automotive Services",
      rating: 5,
      quote: "I was skeptical about AI marketing, but the results speak for themselves. Our online reviews went from 3.2 to 4.8 stars, and we're booking more appointments than ever. The missed call text-back feature alone has captured dozens of leads we would have lost.",
      results: [
        { metric: "Review Rating", value: "3.2 → 4.8★" },
        { metric: "New Customers", value: "180%" },
        { metric: "Revenue Growth", value: "95%" }
      ],
      avatar: "MR"
    },
    {
      name: "Lisa Chen",
      business: "Chen's Family Kitchen",
      industry: "Restaurant",
      rating: 5,
      quote: "As a busy restaurant owner, I never had time for social media or email marketing. Now our AI system posts daily, sends targeted promotions, and even responds to customer inquiries. Our repeat customer rate has increased by 40%.",
      results: [
        { metric: "Repeat Customers", value: "40%" },
        { metric: "Online Orders", value: "150%" },
        { metric: "Social Engagement", value: "400%" }
      ],
      avatar: "LC"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4">
            Client Success Stories
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Real Results from{' '}
            <span className="text-blue-600">Real Businesses</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about 
            the transformation they've experienced with our AI-powered marketing system.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-6">
                <Quote className="w-8 h-8 text-blue-600 opacity-50" />
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.quote}"
              </blockquote>

              {/* Results */}
              <div className="grid grid-cols-1 gap-3 mb-6">
                {testimonial.results.map((result, resultIndex) => (
                  <div key={resultIndex} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-sm text-gray-600">{result.metric}</span>
                    <span className="font-bold text-green-600">{result.value}</span>
                  </div>
                ))}
              </div>

              {/* Client Info */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.business}</div>
                  <div className="text-xs text-blue-600 font-medium">{testimonial.industry}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 lg:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Trusted by 200+ Small Businesses
            </h3>
            <p className="text-xl text-blue-100">
              Join the growing community of successful businesses using AI-powered marketing
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">200+</div>
              <div className="text-blue-100">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">150%</div>
              <div className="text-blue-100">Avg Lead Increase</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">4.9★</div>
              <div className="text-blue-100">Client Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

