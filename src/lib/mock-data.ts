export const students = [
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
]

export const faculty = [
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
]

export const courses = [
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
]

export const classrooms = [
  { id: 'C001', name: 'Room 101', capacity: 60, type: 'Lecture Hall' },
  { id: 'C002', name: 'Room 102', capacity: 60, type: 'Lecture Hall' },
  { id: 'C003', name: 'Lab A', capacity: 30, type: 'Lab' },
  { id: 'C004', name: 'Room 201', capacity: 40, type: 'Classroom' },
  { id: 'C005', name: 'Room 202', capacity: 40, type: 'Classroom' },
]
