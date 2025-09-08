import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BlogPost from './components/BlogPost.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import './App.css'

function App() {
  const [showBlogPost, setShowBlogPost] = useState(false)

  const handleShowBlogPost = () => {
    setShowBlogPost(true)
    window.scrollTo(0, 0)
  }

  const handleBackToServices = () => {
    setShowBlogPost(false)
    document.getElementById("services").scrollIntoView({ behavior: "smooth" })
  }

  if (showBlogPost) {
    return (
      <div className="min-h-screen">
        <Header />
        <BlogPost onBack={handleBackToServices} />
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services onShowBlogPost={handleShowBlogPost} />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
      <ChatWidget />
    </div>
  )
}

export default App
