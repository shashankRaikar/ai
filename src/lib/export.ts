// PDF Export utility
import jsPDF from 'jspdf'
import * as XLSX from 'xlsx'

export const exportToPDF = (data: any[], filename: string, title: string) => {
  const doc = new jsPDF()
  
  // Add title
  doc.setFontSize(20)
  doc.text(title, 20, 20)
  
  // Add timestamp
  doc.setFontSize(10)
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30)
  
  // Add table headers
  const headers = Object.keys(data[0] || {})
  let yPosition = 50
  
  doc.setFontSize(12)
  headers.forEach((header, index) => {
    doc.text(header, 20 + (index * 40), yPosition)
  })
  
  // Add table data
  doc.setFontSize(10)
  data.forEach((row, rowIndex) => {
    yPosition += 10
    headers.forEach((header, colIndex) => {
      doc.text(String(row[header] || ''), 20 + (colIndex * 40), yPosition)
    })
  })
  
  doc.save(filename)
}

export const exportToExcel = (data: any[], filename: string) => {
  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Data')
  XLSX.writeFile(wb, filename)
}

export const exportStudentData = (students: any[]) => {
  const data = students.map(student => ({
    'Student ID': student.id,
    'Name': student.name,
    'Program': student.program,
    'Semester': student.semester,
    'Major': student.major,
    'Minor': student.minor,
    'Credits': student.credits
  }))
  
  exportToExcel(data, 'students.xlsx')
}

export const exportFacultyData = (faculty: any[]) => {
  const data = faculty.map(member => ({
    'Faculty ID': member.id,
    'Name': member.name,
    'Department': member.department,
    'Expertise': member.expertise,
    'Workload': member.workload,
    'Availability': member.availability
  }))
  
  exportToExcel(data, 'faculty.xlsx')
}

export const exportCourseData = (courses: any[]) => {
  const data = courses.map(course => ({
    'Course Code': course.courseCode,
    'Course Name': course.courseName,
    'Type': course.type,
    'Category': course.category,
    'Credits': course.credits,
    'Program': course.program,
    'Semester': course.semester,
    'Enrolled': course.enrolled,
    'Capacity': course.capacity
  }))
  
    exportToExcel(data, 'courses.xlsx')
  
  }
  
  
  
  export const exportTimetableData = (timetable: any) => {
  
    if (!timetable) return
  
  
  
    const data = timetable.entries.map((entry: any) => ({
  
      Day: entry.day,
  
      Time: entry.time,
  
      'Course Code': entry.courseCode,
  
      'Course Name': entry.courseName,
  
      Faculty: entry.faculty,
  
      Room: entry.room,
  
      Type: entry.type
  
    }))
  
  
  
    exportToExcel(data, `${timetable.name.replace(/ /g, '_')}.xlsx`)
  
  }
  
  