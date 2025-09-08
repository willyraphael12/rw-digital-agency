import { Zap, Target, Lightbulb } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-blue-600">RW Digital Agency</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are more than just a marketing agency; we are your dedicated partner in growth, 
            leveraging the power of Artificial Intelligence to transform your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Vision Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-xl">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              To be the leading partner for small to medium-sized businesses and local enterprises, 
              empowering them to achieve unprecedented growth and efficiency through innovative, 
              AI-driven marketing and sales solutions.
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-xl">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              RW Digital Agency is dedicated to revolutionizing how small to medium-sized businesses 
              and niche local businesses approach marketing and sales. We achieve this by building 
              and deploying comprehensive, all-in-one AI-powered systems that automate content creation, 
              optimize lead engagement, and enhance online presence. Our mission is to save our clients 
              valuable time and resources while delivering superior, measurable results that drive 
              sustainable business growth.
            </p>
          </div>
        </div>

        {/* Team Collaboration Image Section */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">
                  Collaborative Excellence
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  At RW Digital Agency, collaboration is at the heart of everything we do. Our team works 
                  seamlessly together, combining human creativity with AI-powered efficiency to deliver 
                  exceptional results for our clients. We believe that the best marketing solutions emerge 
                  when diverse perspectives unite around a common goal.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our collaborative approach ensures that every project benefits from multiple viewpoints, 
                  rigorous quality control, and innovative problem-solving techniques that set us apart 
                  in the digital marketing landscape.
                </p>
              </div>
              <div className="relative">
                <img 
                  src="/team-collaboration.jpg" 
                  alt="Team collaboration at RW Digital Agency" 
                  className="w-full h-auto rounded-xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-20 blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional About Content (Optional) */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Our Commitment to Your Success
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            At RW Digital Agency, we believe in a partnership approach. Your success is our success. 
            We continuously innovate and refine our AI solutions to ensure you always stay ahead in the 
            competitive digital landscape. We are committed to transparency, measurable results, and 
            providing unparalleled support to every client.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About

