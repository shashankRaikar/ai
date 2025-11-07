'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ServicesSection from '@/components/services-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'
import { Sparkles, ArrowRight, Star, Users, Award } from 'lucide-react'
import { useAuth } from '@/components/providers'

export default function Home() {
  const { isLoggedIn } = useAuth()
  const [reviewData, setReviewData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: ''
  })
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Principal, Delhi Public School",
      rating: 5,
      comment: "This AI timetable system has revolutionized how we manage our academic schedules. The NEP 2020 compliance features are exceptional!",
      avatar: "SJ"
    },
    {
      id: 2,
      name: "Prof. Rajesh Kumar",
      role: "Dean, IIT Bombay",
      rating: 5,
      comment: "Intelligent scheduling that considers faculty expertise and student preferences. A game-changer for educational institutions.",
      avatar: "RK"
    },
    {
      id: 3,
      name: "Priya Sharma",
      role: "Academic Coordinator",
      rating: 5,
      comment: "The multidisciplinary education structure implementation has made our curriculum planning so much more efficient.",
      avatar: "PS"
    }
  ])

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (reviewData.name && reviewData.email && reviewData.comment) {
      const newReview = {
        id: reviews.length + 1,
        name: reviewData.name,
        role: "User",
        rating: reviewData.rating,
        comment: reviewData.comment,
        avatar: reviewData.name.split(' ').map(n => n[0]).join('').toUpperCase()
      }
      setReviews([newReview, ...reviews])
      setReviewData({ name: '', email: '', rating: 5, comment: '' })
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Dedicated Card Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Transform Your Institution Today
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Experience the power of AI-driven timetable management that adapts to your unique educational needs
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0 shadow-2xl">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="h-10 w-10" />
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  Ready to Revolutionize Your Academic Scheduling?
                </h3>
                <p className="text-xl mb-8 text-blue-100">
                  Join hundreds of institutions already benefiting from our AI-powered NEP 2020 compliant system
                </p>
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                  Generate Your Timetable Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Review Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Hear from educational institutions that have transformed their academic operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-gray-50 dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                        {review.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{review.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{review.role}</p>
                      </div>
                    </div>
                    <div className="flex mb-3">
                      {renderStars(review.rating)}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 italic">
                      "{review.comment}"
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Review Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-gray-50 dark:bg-gray-800 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                  Share Your Experience
                </h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Name"
                      value={reviewData.name}
                      onChange={(e) => setReviewData(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                    <Input
                      type="email"
                      placeholder="Your Email"
                      value={reviewData.email}
                      onChange={(e) => setReviewData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-700 dark:text-gray-300">Rating:</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewData(prev => ({ ...prev, rating: star }))}
                          className="p-1"
                        >
                          <Star
                            className={`h-6 w-6 ${star <= reviewData.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 hover:text-yellow-400'}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    placeholder="Share your experience with our AI Timetable System..."
                    value={reviewData.comment}
                    onChange={(e) => setReviewData(prev => ({ ...prev, comment: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    rows={4}
                    required
                  />
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Submit Review
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}