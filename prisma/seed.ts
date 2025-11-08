import { PrismaClient } from '@prisma/client'
import { students, faculty, courses, classrooms } from '../src/lib/mock-data'

const prisma = new PrismaClient()

async function main() {
  // Create users (students)
  for (const student of students) {
    await prisma.user.create({
      data: {
        id: student.id,
        name: student.name,
        email: `${student.name.toLowerCase().replace(/\s/g, '.')}@example.com`,
        role: 'student'
      }
    })
  }

  // Create faculty
  for (const f of faculty) {
    await prisma.faculty.create({
      data: {
        id: f.id,
        name: f.name,
        department: f.department,
        expertise: f.expertise,
        workload: f.workload,
        availability: f.availability
      }
    })
  }

  // Create courses
  for (const course of courses) {
    await prisma.course.create({
      data: {
        id: course.id,
        courseCode: course.courseCode,
        courseName: course.courseName,
        type: course.type,
        category: course.category,
        credits: course.credits,
        program: course.program,
        semester: course.semester,
        description: course.description,
        enrolled: course.enrolled,
        capacity: course.capacity
      }
    })
  }

  // Create classrooms
  for (const room of classrooms) {
    await prisma.classroom.create({
      data: {
        id: room.id,
        name: room.name,
        capacity: room.capacity,
        type: room.type
      }
    })
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })