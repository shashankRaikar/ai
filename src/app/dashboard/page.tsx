'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  UserCheck, 
  BookOpen, 
  Home, 
  TrendingUp, 
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  BarChart3,
  FileText,
  Users2,
  MapPin,
  Award
} from 'lucide-react'
import { useAuth } from '@/components/providers'
import { exportStudentData, exportFacultyData, exportCourseData } from '@/lib/export'

interface DashboardStats {
  activeUsers: number
  facultyMembers: number
  activeCourses: number
  classrooms: number
}

interface RecentActivity {
  id: string
  action: string
  time: string
  type: 'success' | 'warning' | 'info'
}

interface Program {
  name: string
  enrolled: number
  capacity: number
  color: string
}

export default function Dashboard() {
  const { user, isLoggedIn } = useAuth()
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'faculty' | 'reports'>('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [stats, setStats] = useState<DashboardStats>({
    activeUsers: 1247,
    facultyMembers: 89,
    activeCourses: 156,
    classrooms: 42
  })

  const [recentActivities] = useState<RecentActivity[]>([
    {
      id: '1',
      action: 'Timetable Generated for B.Ed. Semester 3',
      time: '2 hours ago',
      type: 'success'
    },
    {
      id: '2',
      action: 'Faculty workload updated for Dr. Sharma',
      time: '4 hours ago',
      type: 'info'
    },
    {
      id: '3',
      action: 'New elective courses added for FYUP',
      time: '1 day ago',
      type: 'success'
    },
    {
      id: '4',
      action: 'Room conflict detected in M.Ed. schedule',
      time: '2 days ago',
      type: 'warning'
    }
  ])

  const [programs] = useState<Program[]>([
    { name: 'B.Ed. Mathematics Education', enrolled: 45, capacity: 60, color: 'bg-blue-500' },
    { name: 'M.Ed. Educational Psychology', enrolled: 32, capacity: 40, color: 'bg-green-500' },
    { name: 'FYUP History', enrolled: 78, capacity: 80, color: 'bg-purple-500' },
    { name: 'ITEP Science Education', enrolled: 55, capacity: 60, color: 'bg-orange-500' }
  ])

  const [students] = useState([
    {
      id: 'STU001',
      name: 'Priya Sharma',
      program: 'B.Ed.',
      semester: 3,
      major: 'Mathematics Education',
      minor: 'Computer Science',
      credits: 22
    },
    {
      id: 'STU002',
      name: 'Rahul Verma',
      program: 'FYUP',
      semester: 5,
      major: 'History',
      minor: 'Political Science',
      credits: 20
    },
    {
      id: 'STU003',
      name: 'Anjali Patel',
      program: 'M.Ed.',
      semester: 2,
      major: 'Educational Psychology',
      minor: 'Guidance & Counseling',
      credits: 18
    },
    {
      id: 'STU004',
      name: 'Vikram Singh',
      program: 'ITEP',
      semester: 4,
      major: 'Science Education',
      minor: 'Environmental Studies',
      credits: 24
    },
    {
      id: 'STU005',
      name: 'Neha Gupta',
      program: 'B.Ed.',
      semester: 1,
      major: 'English Education',
      minor: 'Hindi',
      credits: 20
    }
  ])

  const [faculty] = useState([
    {
      id: 'FAC001',
      name: 'Dr. Rajesh Kumar',
      department: 'Mathematics',
      expertise: 'Algebra, Calculus',
      workload: 18,
      availability: 'Mon-Wed-Fri'
    },
    {
      id: 'FAC002',
      name: 'Prof. Sarah Johnson',
      department: 'Psychology',
      expertise: 'Educational Psychology',
      workload: 16,
      availability: 'Tue-Thu'
    },
    {
      id: 'FAC003',
      name: 'Dr. Amit Sharma',
      department: 'Science',
      expertise: 'Physics, Chemistry',
      workload: 20,
      availability: 'Mon-Wed-Thu'
    },
    {
      id: 'FAC004',
      name: 'Prof. Meera Patel',
      department: 'Languages',
      expertise: 'English Literature',
      workload: 14,
      availability: 'Tue-Fri'
    },
    {
      id: 'FAC005',
      name: 'Dr. Vikram Singh',
      department: 'History',
      expertise: 'Modern History',
      workload: 15,
      availability: 'Mon-Thu-Fri'
    }
  ])

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = '/auth'
    }
  }, [isLoggedIn])

  if (!isLoggedIn) {
    return <div>Loading...</div>
  }

  const getActivityIcon = (type: RecentActivity['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'info':
        return <Clock className="h-4 w-4 text-blue-500" />
    }
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: 'Active Users',
            value: stats.activeUsers,
            icon: Users,
            color: 'from-blue-500 to-blue-600',
            change: '+12%'
          },
          {
            title: 'Faculty Members',
            value: stats.facultyMembers,
            icon: UserCheck,
            color: 'from-green-500 to-green-600',
            change: '+5%'
          },
          {
            title: 'Active Courses',
            value: stats.activeCourses,
            icon: BookOpen,
            color: 'from-purple-500 to-purple-600',
            change: '+8%'
          },
          {
            title: 'Classrooms/Labs',
            value: stats.classrooms,
            icon: Home,
            color: 'from-orange-500 to-orange-600',
            change: '+3%'
          }
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-green-600">
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value.toLocaleString()}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.title}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Program Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Program Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {programs.map((program, index) => (
              <div key={program.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900 dark:text-white">
                    {program.name}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {program.enrolled}/{program.capacity} students
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Progress 
                    value={(program.enrolled / program.capacity) * 100} 
                    className="flex-1"
                  />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {Math.round((program.enrolled / program.capacity) * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-900 dark:text-white">
                Timetable Completion
              </span>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                87%
              </Badge>
            </div>
            <Progress value={87} className="mt-2" />
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={activity.id} className="flex items-center space-x-3">
                {getActivityIcon(activity.type)}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* NEP 2020 Compliance Status */}
      <Card>
        <CardHeader>
          <CardTitle>NEP 2020 Compliance Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'Multidisciplinary Structure',
                status: 'Implemented',
                color: 'bg-green-500'
              },
              {
                title: 'Credit-Based System',
                status: 'Active',
                color: 'bg-green-500'
              },
              {
                title: 'Flexible Electives',
                status: 'Configured',
                color: 'bg-green-500'
              }
            ].map((compliance, index) => (
              <div key={compliance.title} className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className={`w-3 h-3 ${compliance.color} rounded-full mx-auto mb-2`} />
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                  {compliance.title}
                </h4>
                <Badge variant="secondary" className="text-xs">
                  {compliance.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderStudents = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Student Information</CardTitle>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Student
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, student ID, or semester..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Student ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Program</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Semester</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Major</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Minor</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Credits</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.program}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.semester}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.major}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.minor}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{student.credits}</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderFaculty = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Faculty Information</CardTitle>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Faculty
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, faculty ID, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Faculty ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Department</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Expertise</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Workload</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Availability</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {faculty.map((facultyMember) => (
                  <tr key={facultyMember.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{facultyMember.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{facultyMember.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{facultyMember.department}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{facultyMember.expertise}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{facultyMember.workload} hrs/week</td>
                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{facultyMember.availability}</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderReports = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Reports and Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Student Data */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Student Data</CardTitle>
                    <Users2 className="h-5 w-5 text-blue-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Total Students</span>
                      <span className="font-medium">{students.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Credits</span>
                      <span className="font-medium">20.8</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Programs</span>
                      <span className="font-medium">4</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={() => exportStudentData(students)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Student Data
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Course Data */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Course Information</CardTitle>
                    <BookOpen className="h-5 w-5 text-green-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Total Courses</span>
                      <span className="font-medium">156</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Core Courses</span>
                      <span className="font-medium">98</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Electives</span>
                      <span className="font-medium">58</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                      <Button size="sm" className="w-full" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Course Codes & Credits
                      </Button>
                      <Button size="sm" className="w-full" variant="outline">
                        <Award className="h-4 w-4 mr-2" />
                        Theory Courses
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Faculty Data */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Faculty Information</CardTitle>
                    <UserCheck className="h-5 w-5 text-purple-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Total Faculty</span>
                      <span className="font-medium">{faculty.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Avg Workload</span>
                      <span className="font-medium">16.6 hrs/week</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Departments</span>
                      <span className="font-medium">5</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700 space-y-2">
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={() => exportFacultyData(faculty)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Faculty Data
                      </Button>
                      <Button size="sm" className="w-full" variant="outline">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Workload Analysis
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Room & Lab Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Room & Lab Availability</CardTitle>
                    <Home className="h-5 w-5 text-orange-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Total Rooms</span>
                      <span className="font-medium">42</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Available</span>
                      <span className="font-medium text-green-600">35</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Occupied</span>
                      <span className="font-medium text-red-600">7</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                      <Button size="sm" className="w-full" variant="outline">
                        <MapPin className="h-4 w-4 mr-2" />
                        View Room Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Field Work & Internships */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Field Work & Internships</CardTitle>
                    <Award className="h-5 w-5 text-indigo-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Active Internships</span>
                      <span className="font-medium">28</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Field Work Projects</span>
                      <span className="font-medium">15</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Students Placed</span>
                      <span className="font-medium">89</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                      <Button size="sm" className="w-full" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Project Components
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* System Analytics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">System Analytics</CardTitle>
                    <BarChart3 className="h-5 w-5 text-pink-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">System Uptime</span>
                      <span className="font-medium text-green-600">99.8%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">API Calls</span>
                      <span className="font-medium">1.2M</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Data Processed</span>
                      <span className="font-medium">45.2 GB</span>
                    </div>
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                      <Button size="sm" className="w-full" variant="outline">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        View Analytics
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Welcome back, {user?.name}! Here's your academic overview.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-8 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'students', label: 'Students' },
              { id: 'faculty', label: 'Faculty' },
              { id: 'reports', label: 'Reports' }
            ].map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'default' : 'ghost'}
                onClick={() => setActiveTab(tab.id as any)}
                className="px-6 py-2"
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'students' && renderStudents()}
            {activeTab === 'faculty' && renderFaculty()}
            {activeTab === 'reports' && renderReports()}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}