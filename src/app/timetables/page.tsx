'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  Clock, 
  Plus, 
  Download, 
  Filter,
  Eye,
  Edit,
  Trash2,
  MapPin,
  User,
  BookOpen,
  CheckCircle,
  AlertCircle,
  ArrowUp
} from 'lucide-react'
import { useAuth } from '@/components/providers'
import { exportTimetableData } from '@/lib/export'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface TimetableEntry {
  id: string
  courseCode: string
  courseName: string
  faculty: string
  room: string
  time: string
  day: string
  type: 'lecture' | 'lab' | 'tutorial'
}

interface Timetable {
  id: string
  name: string
  program: string
  semester: number
  status: 'active' | 'draft' | 'archived'
  generatedAt: string
  entries: TimetableEntry[]
}

export default function Timetables() {
  const { isLoggedIn } = useAuth()
  const [selectedTimetable, setSelectedTimetable] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')
  const [showGoToTop, setShowGoToTop] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingTimetable, setEditingTimetable] = useState<Timetable | null>(null)
  
  const [timetables, setTimetables] = useState<Timetable[]>([
    {
      id: '1',
      name: 'B.Ed. Semester 3',
      program: 'B.Ed.',
      semester: 3,
      status: 'active',
      generatedAt: '2024-01-15',
      entries: [
        {
          id: '1',
          courseCode: 'EDU301',
          courseName: 'Educational Technology',
          faculty: 'Dr. Sarah Johnson',
          room: 'Room 201',
          time: '9:00 AM - 10:30 AM',
          day: 'Monday',
          type: 'lecture'
        },
        {
          id: '2',
          courseCode: 'EDU302',
          courseName: 'Assessment Methods',
          faculty: 'Prof. Rajesh Kumar',
          room: 'Lab 101',
          time: '11:00 AM - 12:30 PM',
          day: 'Monday',
          type: 'lab'
        },
        {
          id: '3',
          courseCode: 'EDU303',
          courseName: 'Curriculum Development',
          faculty: 'Dr. Meera Patel',
          room: 'Room 205',
          time: '2:00 PM - 3:30 PM',
          day: 'Monday',
          type: 'lecture'
        },
        {
          id: '4',
          courseCode: 'EDU304',
          courseName: 'Research Methodology',
          faculty: 'Dr. Amit Sharma',
          room: 'Room 301',
          time: '9:00 AM - 10:30 AM',
          day: 'Tuesday',
          type: 'lecture'
        },
        {
          id: '5',
          courseCode: 'EDU305',
          courseName: 'Educational Leadership',
          faculty: 'Prof. Priya Singh',
          room: 'Conference Hall',
          time: '11:00 AM - 12:30 PM',
          day: 'Tuesday',
          type: 'tutorial'
        }
      ]
    },
    {
      id: '2',
      name: 'M.Ed. Semester 1',
      program: 'M.Ed.',
      semester: 1,
      status: 'active',
      generatedAt: '2024-01-10',
      entries: [
        {
          id: '6',
          courseCode: 'MED101',
          courseName: 'Advanced Educational Psychology',
          faculty: 'Dr. Robert Chen',
          room: 'Room 401',
          time: '10:00 AM - 11:30 AM',
          day: 'Wednesday',
          type: 'lecture'
        },
        {
          id: '7',
          courseCode: 'MED102',
          courseName: 'Educational Statistics',
          faculty: 'Prof. Lisa Wang',
          room: 'Lab 201',
          time: '2:00 PM - 4:00 PM',
          day: 'Wednesday',
          type: 'lab'
        }
      ]
    },
    {
      id: '3',
      name: 'FYUP Semester 5',
      program: 'FYUP',
      semester: 5,
      status: 'draft',
      generatedAt: '2024-01-20',
      entries: [
        {
          id: '8',
          courseCode: 'FYUP501',
          courseName: 'Contemporary Issues in Education',
          faculty: 'Dr. James Miller',
          room: 'Auditorium',
          time: '9:00 AM - 10:30 AM',
          day: 'Thursday',
          type: 'lecture'
        }
      ]
    },
    {
      id: '4',
      name: 'B.Tech CSE Semester 5',
      program: 'B.Tech CSE',
      semester: 5,
      status: 'active',
      generatedAt: '2024-01-22',
      entries: [
        {
          id: '9',
          courseCode: 'CSE301',
          courseName: 'Operating Systems',
          faculty: 'Dr. John Doe',
          room: 'Room 301',
          time: '9:30 AM - 11:00 AM',
          day: 'Monday',
          type: 'lecture'
        },
        {
          id: '10',
          courseCode: 'CSE302',
          courseName: 'Database Management',
          faculty: 'Prof. Jane Smith',
          room: 'Lab 102',
          time: '11:00 AM - 12:30 PM',
          day: 'Monday',
          type: 'lab'
        }
      ]
    }
  ])

  const timeSlots = [
    '8:00 AM - 9:30 AM',
    '9:30 AM - 11:00 AM',
    '11:00 AM - 12:30 PM',
    '12:30 PM - 2:00 PM',
    '2:00 PM - 3:30 PM',
    '3:30 PM - 5:00 PM'
  ]

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  const [isLatestSelected, setIsLatestSelected] = useState(false)

  const getLatestTimetable = () => {
    return timetables.length > 0 ? timetables[timetables.length - 1] : null
  }

  useEffect(() => {
    if (!isLoggedIn) {
      window.location.href = '/auth'
    }
  }, [isLoggedIn])

  useEffect(() => {
    const latestTimetable = getLatestTimetable()
    if (latestTimetable) {
      setSelectedTimetable(latestTimetable.id)
      setIsLatestSelected(true)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowGoToTop(true)
      } else {
        setShowGoToTop(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleGenerateTimetable = () => {
    // Default to generating for B.Ed. semester 3 - you can add a dialog to select program and semester
    const { generateTimetable, validateTimetable } = require('@/lib/timetable-generator')
    const generatedTimetable = generateTimetable('B.Ed.', 3)
    
    // Validate the timetable
    const validation = validateTimetable(generatedTimetable.entries)
    if (!validation.isValid) {
      console.error('Timetable has conflicts:', validation.conflicts)
      return
    }

    setTimetables(prev => [...prev, generatedTimetable])
    setSelectedTimetable(generatedTimetable.id)
  }

  const handleToggleStatus = (timetableId: string, currentStatus: 'active' | 'draft' | 'archived') => {
    const newStatus = currentStatus === 'active' ? 'draft' : 'active'
    setTimetables(prev =>
      prev.map(t => (t.id === timetableId ? { ...t, status: newStatus } : t))
    )
  }

  const handleDeleteTimetable = (timetableId: string) => {
    if (window.confirm('Are you sure you want to delete this timetable?')) {
      setTimetables(prev => prev.filter(t => t.id !== timetableId))
      setSelectedTimetable(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'archived':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'lecture':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'lab':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'tutorial':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getEntryForSlot = (timetable: Timetable, day: string, timeSlot: string) => {
    return timetable.entries.find(entry => 
      entry.day === day && entry.time === timeSlot
    )
  }

  const handleUpdateTimetable = () => {
    if (!editingTimetable) return
    setTimetables(prev =>
      prev.map(t => (t.id === editingTimetable.id ? editingTimetable : t))
    )
    setIsEditModalOpen(false)
    setEditingTimetable(null)
  }

  const renderEditModal = () => {
    if (!editingTimetable) return null

    return (
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Timetable</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Timetable Name</Label>
              <Input
                id="name"
                value={editingTimetable.name}
                onChange={(e) =>
                  setEditingTimetable({ ...editingTimetable, name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="program">Program</Label>
              <Input
                id="program"
                value={editingTimetable.program}
                onChange={(e) =>
                  setEditingTimetable({ ...editingTimetable, program: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Input
                id="semester"
                type="number"
                value={editingTimetable.semester}
                onChange={(e) =>
                  setEditingTimetable({
                    ...editingTimetable,
                    semester: parseInt(e.target.value, 10) || 0
                  })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateTimetable}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  const selectedTimetableData = timetables.find(t => t.id === selectedTimetable)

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
                Timetables
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Manage and view academic schedules
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                variant={isLatestSelected ? 'default' : 'outline'}
                onClick={() => {
                  const latest = getLatestTimetable()
                  if (latest) {
                    setSelectedTimetable(latest.id)
                    setIsLatestSelected(true)
                  }
                }}
              >
                <Clock className="h-4 w-4 mr-2" />
                Latest
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleGenerateTimetable}>
                <Plus className="h-4 w-4 mr-2" />
                Generate Timetable
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Timetables</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{timetables.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {timetables.filter(t => t.status === 'active').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Draft</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {timetables.filter(t => t.status === 'draft').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                    <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Classes</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {timetables.reduce((sum, t) => sum + t.entries.length, 0)}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Timetables List */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>All Timetables</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {timetables.map((timetable) => (
                      <motion.div
                        key={timetable.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div
                          className={`p-4 rounded-lg border cursor-pointer transition-all ${
                            selectedTimetable === timetable.id
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                          onClick={() => {
                            setSelectedTimetable(timetable.id)
                            setIsLatestSelected(false)
                          }}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {timetable.name}
                            </h3>
                            <Badge className={getStatusColor(timetable.status)}>
                              {timetable.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {timetable.program} - Semester {timetable.semester}
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {timetable.entries.length} classes
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(timetable.generatedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Timetable Details */}
            <div className="lg:col-span-2">
              {selectedTimetableData ? (
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>{selectedTimetableData.name}</CardTitle>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleToggleStatus(selectedTimetableData.id, selectedTimetableData.status)}>
                          {selectedTimetableData.status === 'active' ? 'Set as Draft' : 'Set as Active'}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => {
                          setEditingTimetable(selectedTimetableData)
                          setIsEditModalOpen(true)
                        }}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => exportTimetableData(selectedTimetableData)}>
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => handleDeleteTimetable(selectedTimetableData.id)}>
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Calendar View */}
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr>
                            <th className="border border-gray-200 dark:border-gray-700 p-2 text-left text-sm font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800">
                              Time
                            </th>
                            {weekDays.map((day) => (
                              <th
                                key={day}
                                className="border border-gray-200 dark:border-gray-700 p-2 text-center text-sm font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800"
                              >
                                {day}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {timeSlots.map((timeSlot) => (
                            <tr key={timeSlot}>
                              <td className="border border-gray-200 dark:border-gray-700 p-2 text-sm text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800 font-medium">
                                {timeSlot}
                              </td>
                              {weekDays.map((day) => {
                                const entry = getEntryForSlot(selectedTimetableData, day, timeSlot)
                                return (
                                  <td
                                    key={`${day}-${timeSlot}`}
                                    className="border border-gray-200 dark:border-gray-700 p-2 align-top"
                                  >
                                    {entry ? (
                                      <div className="space-y-1">
                                        <div className={`text-xs p-1 rounded ${getTypeColor(entry.type)}`}>
                                          {entry.courseCode}
                                        </div>
                                        <div className="text-xs font-medium text-gray-900 dark:text-white">
                                          {entry.courseName}
                                        </div>
                                        <div className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
                                          <User className="h-3 w-3 mr-1" />
                                          {entry.faculty}
                                        </div>
                                        <div className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
                                          <MapPin className="h-3 w-3 mr-1" />
                                          {entry.room}
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="h-16" />
                                    )}
                                  </td>
                                )
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Legend */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-100 dark:bg-blue-900 rounded" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Lecture</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-100 dark:bg-green-900 rounded" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Lab</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-100 dark:bg-purple-900 rounded" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Tutorial</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      Select a Timetable
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Choose a timetable from the list to view its details
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </motion.div>
      </div>
      <AnimatePresence>
        {showGoToTop && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-8 right-8"
          >
            <Button
              className="rounded-full"
              size="icon"
              onClick={scrollToTop}
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      {renderEditModal()}
    </div>
  )
}