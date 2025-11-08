'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { 
  BookOpen, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Eye,
  Clock,
  Users,
  Award
} from 'lucide-react'
import { useAuth } from '@/components/providers'
import { exportCourseData } from '@/lib/export'

interface Course {
  id: string
  courseCode: string
  courseName: string
  type: string
  category: string
  credits: number
  program: string
  semester: number
  description?: string
  enrolled?: number
  capacity?: number
}

export default function Courses() {
  const { isLoggedIn } = useAuth()
  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false)
  const [isViewCourseModalOpen, setIsViewCourseModalOpen] = useState(false)
  const [isEditCourseModalOpen, setIsEditCourseModalOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [newCourseData, setNewCourseData] = useState({
    id: '',
    courseCode: '',
    courseName: '',
    type: '',
    category: '',
    credits: '',
    program: '',
    semester: '',
    description: '',
    enrolled: '',
    capacity: ''
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      courseCode: 'EDU101',
      courseName: 'Educational Psychology',
      type: 'Core',
      category: 'Theory',
      credits: 4,
      program: 'B.Ed.',
      semester: 1,
      description: 'Introduction to psychological principles in education',
      enrolled: 45,
      capacity: 60
    },
    {
      id: '2',
      courseCode: 'EDU102',
      courseName: 'Mathematics Education',
      type: 'Core',
      category: 'Theory',
      credits: 4,
      program: 'B.Ed.',
      semester: 2,
      description: 'Advanced teaching methods for mathematics',
      enrolled: 32,
      capacity: 40
    },
    {
      id: '3',
      courseCode: 'EDU201',
      courseName: 'Guidance and Counseling',
      type: 'Elective',
      category: 'Practical',
      credits: 3,
      program: 'M.Ed.',
      semester: 1,
      description: 'Techniques for student guidance and counseling',
      enrolled: 28,
      capacity: 35
    },
    {
      id: '4',
      courseCode: 'EDU301',
      courseName: 'Environmental Studies',
      type: 'Elective',
      category: 'Theory',
      credits: 3,
      program: 'ITEP',
      semester: 3,
      description: 'Environmental education and sustainability',
      enrolled: 55,
      capacity: 60
    },
    {
      id: '5',
      courseCode: 'EDU401',
      courseName: 'Modern Indian History',
      type: 'Core',
      category: 'Theory',
      credits: 4,
      program: 'FYUP',
      semester: 2,
      description: 'Comprehensive study of modern Indian history',
      enrolled: 78,
      capacity: 80
    }
  ])

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = '/auth'
    }
  }, [isLoggedIn])

  const filteredCourses = courses.filter(course =>
    course.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.program.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Core':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'Elective':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Theory':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'Practical':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const handleNewCourseInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setNewCourseData(prev => ({ ...prev, [id]: value }))
  }

  const handleAddCourse = () => {
    const newCourse = {
      ...newCourseData,
      id: (courses.length + 1).toString(),
      credits: parseInt(newCourseData.credits, 10) || 0,
      semester: parseInt(newCourseData.semester, 10) || 0,
      enrolled: parseInt(newCourseData.enrolled, 10) || 0,
      capacity: parseInt(newCourseData.capacity, 10) || 0,
    }
    setCourses(prev => [...prev, newCourse])
    setIsAddCourseModalOpen(false)
    setNewCourseData({
      id: '',
      courseCode: '',
      courseName: '',
      type: '',
      category: '',
      credits: '',
      program: '',
      semester: '',
      description: '',
      enrolled: '',
      capacity: ''
    })
  }

  const handleDeleteCourse = (courseId: string) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(prev => prev.filter(course => course.id !== courseId))
    }
  }

  const handleUpdateCourse = () => {
    const updatedCourse = {
      ...newCourseData,
      credits: parseInt(newCourseData.credits, 10) || 0,
      semester: parseInt(newCourseData.semester, 10) || 0,
      enrolled: parseInt(newCourseData.enrolled, 10) || 0,
      capacity: parseInt(newCourseData.capacity, 10) || 0,
    }
    setCourses(prev => prev.map(course => course.id === updatedCourse.id ? updatedCourse : course))
    setIsEditCourseModalOpen(false)
    setNewCourseData({
      id: '',
      courseCode: '',
      courseName: '',
      type: '',
      category: '',
      credits: '',
      program: '',
      semester: '',
      description: '',
      enrolled: '',
      capacity: ''
    })
  }

  const renderEditCourseModal = () => (
    <Dialog open={isEditCourseModalOpen} onOpenChange={setIsEditCourseModalOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Course</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="courseCode" className="text-right">
              Course Code
            </Label>
            <Input id="courseCode" value={newCourseData.courseCode} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="courseName" className="text-right">
              Course Name
            </Label>
            <Input id="courseName" value={newCourseData.courseName} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">
              Type
            </Label>
            <Input id="type" value={newCourseData.type} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Input id="category" value={newCourseData.category} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="credits" className="text-right">
              Credits
            </Label>
            <Input id="credits" type="number" value={newCourseData.credits} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="program" className="text-right">
              Program
            </Label>
            <Input id="program" value={newCourseData.program} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="semester" className="text-right">
              Semester
            </Label>
            <Input id="semester" type="number" value={newCourseData.semester} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Input id="description" value={newCourseData.description} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="enrolled" className="text-right">
              Enrolled
            </Label>
            <Input id="enrolled" type="number" value={newCourseData.enrolled} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="capacity" className="text-right">
              Capacity
            </Label>
            <Input id="capacity" type="number" value={newCourseData.capacity} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsEditCourseModalOpen(false)}>Cancel</Button>
          <Button onClick={handleUpdateCourse}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  const renderViewCourseModal = () => {
    if (!selectedCourse) return null

    return (
      <Dialog open={isViewCourseModalOpen} onOpenChange={setIsViewCourseModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedCourse.courseName}</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-2">
            <p><strong>Course Code:</strong> {selectedCourse.courseCode}</p>
            <p><strong>Type:</strong> {selectedCourse.type}</p>
            <p><strong>Category:</strong> {selectedCourse.category}</p>
            <p><strong>Credits:</strong> {selectedCourse.credits}</p>
            <p><strong>Program:</strong> {selectedCourse.program}</p>
            <p><strong>Semester:</strong> {selectedCourse.semester}</p>
            <p><strong>Description:</strong> {selectedCourse.description}</p>
            <p><strong>Enrollment:</strong> {selectedCourse.enrolled}/{selectedCourse.capacity}</p>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsViewCourseModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  const renderAddCourseModal = () => (
    <Dialog open={isAddCourseModalOpen} onOpenChange={setIsAddCourseModalOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Course</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="courseCode" className="text-right">
              Course Code
            </Label>
            <Input id="courseCode" value={newCourseData.courseCode} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="courseName" className="text-right">
              Course Name
            </Label>
            <Input id="courseName" value={newCourseData.courseName} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">
              Type
            </Label>
            <Input id="type" value={newCourseData.type} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Input id="category" value={newCourseData.category} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="credits" className="text-right">
              Credits
            </Label>
            <Input id="credits" type="number" value={newCourseData.credits} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="program" className="text-right">
              Program
            </Label>
            <Input id="program" value={newCourseData.program} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="semester" className="text-right">
              Semester
            </Label>
            <Input id="semester" type="number" value={newCourseData.semester} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Input id="description" value={newCourseData.description} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="enrolled" className="text-right">
              Enrolled
            </Label>
            <Input id="enrolled" type="number" value={newCourseData.enrolled} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="capacity" className="text-right">
              Capacity
            </Label>
            <Input id="capacity" type="number" value={newCourseData.capacity} onChange={handleNewCourseInputChange} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsAddCourseModalOpen(false)}>Cancel</Button>
          <Button onClick={handleAddCourse}>Add Course</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Course Information
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Manage and organize academic courses
              </p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsAddCourseModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Course
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Courses</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{courses.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Core Courses</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {courses.filter(c => c.type === 'Core').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Electives</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {courses.filter(c => c.type === 'Elective').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Credits</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {courses.reduce((sum, course) => sum + course.credits, 0)}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by course code, name, or program..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" onClick={() => exportCourseData(courses)}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Courses Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Course Code</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Course Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Type</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Credits</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Program</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Semester</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Enrollment</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCourses.map((course, index) => (
                      <motion.tr
                        key={course.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {course.courseCode}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {course.courseName}
                            </p>
                            {course.description && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {course.description}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getTypeColor(course.type)}>
                            {course.type}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getCategoryColor(course.category)}>
                            {course.category}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {course.credits}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">
                          {course.program}
                        </td>
                        <td className="py-3 px-4 text-gray-900 dark:text-white">
                          {course.semester}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex-1">
                              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{
                                    width: `${((course.enrolled || 0) / (course.capacity || 1)) * 100}%`
                                  }}
                                />
                              </div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                              {course.enrolled}/{course.capacity}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm" onClick={() => {
                              setSelectedCourse(course)
                              setIsViewCourseModalOpen(true)
                            }}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => {
                              setNewCourseData({
                                id: course.id,
                                courseCode: course.courseCode,
                                courseName: course.courseName,
                                type: course.type,
                                category: course.category,
                                credits: course.credits.toString(),
                                program: course.program,
                                semester: course.semester.toString(),
                                description: course.description || '',
                                enrolled: (course.enrolled || '').toString(),
                                capacity: (course.capacity || '').toString()
                              })
                              setIsEditCourseModalOpen(true)
                            }}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteCourse(course.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        {renderAddCourseModal()}
        {renderViewCourseModal()}
        {renderEditCourseModal()}
      </div>
    </div>
  )
}