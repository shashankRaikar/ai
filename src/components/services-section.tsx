'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Calendar, 
  Users, 
  BookOpen, 
  Clock, 
  BarChart3, 
  Shield, 
  Zap, 
  Settings,
  ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Calendar,
    title: "Intelligent Timetable Generation",
    description: "AI-powered scheduling that optimizes faculty availability, room allocation, and student preferences while eliminating conflicts.",
    features: ["Automated conflict detection", "Multi-constraint optimization", "Real-time adjustments"]
  },
  {
    icon: Users,
    title: "Student Management System",
    description: "Comprehensive student data management with enrollment tracking, credit monitoring, and academic progress analytics.",
    features: ["Multi-disciplinary tracking", "Credit management", "Performance analytics"]
  },
  {
    icon: BookOpen,
    title: "Course Administration",
    description: "Streamlined course management with flexible curriculum design aligned with NEP 2020 guidelines.",
    features: ["Dynamic course catalog", "Elective management", "Credit-based system"]
  },
  {
    icon: Clock,
    title: "Faculty Workload Management",
    description: "Balanced distribution of teaching responsibilities with expertise matching and availability tracking.",
    features: ["Workload balancing", "Expertise matching", "Availability tracking"]
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Comprehensive insights into institutional performance with customizable reports and data visualization.",
    features: ["Real-time dashboards", "Custom reports", "Trend analysis"]
  },
  {
    icon: Shield,
    title: "NEP 2020 Compliance",
    description: "Built-in compliance with National Education Policy 2020 ensuring multidisciplinary education structures.",
    features: ["Policy alignment", "Audit trails", "Compliance reporting"]
  }
]

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive AI-driven solutions designed to transform educational institution management
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-gray-50 dark:bg-gray-900 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <Zap className="h-10 w-10" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4">
                Ready to Transform Your Institution?
              </h3>
              <p className="text-xl mb-8 text-blue-100">
                Join hundreds of educational institutions already using AI to optimize their academic operations
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
                  <Settings className="mr-2 h-5 w-5" />
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}