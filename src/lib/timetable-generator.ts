import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Generator assumptions:
// - 5 weekdays: Monday..Friday
// - 8 slots per day (indexed 0..7). Default human labels provided below.
// - Faculty availability stored as a string (e.g. "Mon-Wed-Fri"). For now we treat availability at day level (if available that day, available all slots).
// - Required weekly slots for a course are derived from its credits (credits rounded up, minimum 1 slot).
// These assumptions can be updated later and the generator made more sophisticated.

export type TimetableEntryOut = {
  courseCode: string
  courseName: string
  facultyId: string
  facultyName: string
  classroomId: string
  classroomName: string
  day: string
  slot: number
  timeLabel: string
  type: string
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const TIME_LABELS = [
  '08:00 - 09:00',
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '12:30 - 13:30',
  '13:30 - 14:30',
  '14:30 - 15:30',
  '15:30 - 16:30'
]

function parseAvailability(av: string) {
  // availability like "Mon-Wed-Fri" => ['Monday','Wednesday','Friday']
  if (!av) return []
  const map: Record<string, string> = {
    Mon: 'Monday',
    Tue: 'Tuesday',
    Wed: 'Wednesday',
    Thu: 'Thursday',
    Fri: 'Friday',
    Sat: 'Saturday',
    Sun: 'Sunday'
  }
  const parts = av.split(/[,;\-\/]/).map(s => s.trim())
  const result: string[] = []
  for (const p of parts) {
    if (!p) continue
    // try abbreviation match
    const ab = p.slice(0, 3)
    if (map[ab]) result.push(map[ab])
    else {
      // try full day name
      const cap = p[0].toUpperCase() + p.slice(1).toLowerCase()
      if (DAYS.includes(cap)) result.push(cap)
    }
  }
  return Array.from(new Set(result))
}

// Main generator
export async function generateTimetable(program: string, semester: number) {
  // Fetch data
  const courses = await prisma.course.findMany({ where: { program, semester } })
  const faculties = await prisma.faculty.findMany()
  const classrooms = await prisma.classroom.findMany()

  // Build quick lookups
  const facultyById = new Map(faculties.map(f => [f.id, f]))
  const roomsById = new Map(classrooms.map(r => [r.id, r]))

  // occupancy maps
  const facultyOccupied: Record<string, Record<number, Set<number>>> = {} // facultyId -> dayIndex -> set(slot)
  const roomOccupied: Record<string, Record<number, Set<number>>> = {}

  function isFacultyFree(fId: string, dayIdx: number, slot: number) {
    const d = facultyOccupied[fId]?.[dayIdx]
    return !d || !d.has(slot)
  }
  function markFaculty(fId: string, dayIdx: number, slot: number) {
    facultyOccupied[fId] ??= {}
    facultyOccupied[fId][dayIdx] ??= new Set()
    facultyOccupied[fId][dayIdx].add(slot)
  }
  function isRoomFree(rId: string, dayIdx: number, slot: number) {
    const d = roomOccupied[rId]?.[dayIdx]
    return !d || !d.has(slot)
  }
  function markRoom(rId: string, dayIdx: number, slot: number) {
    roomOccupied[rId] ??= {}
    roomOccupied[rId][dayIdx] ??= new Set()
    roomOccupied[rId][dayIdx].add(slot)
  }

  const entries: TimetableEntryOut[] = []
  const conflicts: string[] = []

  // helper: find faculties suitable for a course (by expertise or department), fallback to all
  function rankFacultiesForCourse(courseName: string, programName: string) {
    const keywords = courseName.split(/\s+/).map(s => s.toLowerCase())
    const scored = faculties.map(f => {
      let score = 0
      const exp = (f.expertise || '').toLowerCase()
      const dept = (f.department || '').toLowerCase()
      if (keywords.some(k => exp.includes(k))) score += 10
      if (programName && dept.includes(programName.toLowerCase())) score += 5
      // lower current workload is slightly preferred
      score += Math.max(0, 10 - (f.workload || 0) / 2)
      return { f, score }
    })
    scored.sort((a, b) => b.score - a.score)
    return scored.map(s => s.f)
  }

  // For each course, assign requiredSlots (assumption: credits => slots)
  for (const course of courses) {
    const requiredSlots = Math.max(1, Math.ceil((course.credits || 1)))
    const courseFaculties = rankFacultiesForCourse(course.courseName, course.program)

    let assigned = 0
    const tried: string[] = []

    // Try to allocate earliest possible day/slot
    for (let dayIdx = 0; dayIdx < DAYS.length && assigned < requiredSlots; dayIdx++) {
      for (let slot = 0; slot < TIME_LABELS.length && assigned < requiredSlots; slot++) {
  // find a faculty who is available this day and free this slot
  let chosenFaculty: any = null
        for (const f of courseFaculties) {
          const availDays = parseAvailability(f.availability || '')
          if (availDays.length > 0 && !availDays.includes(DAYS[dayIdx])) continue
          if (!isFacultyFree(f.id, dayIdx, slot)) continue
          chosenFaculty = f
          break
        }

        // if none found among ranked faculties, try any faculty who is free and available
        if (!chosenFaculty) {
          for (const f of faculties) {
            const availDays = parseAvailability(f.availability || '')
            if (availDays.length > 0 && !availDays.includes(DAYS[dayIdx])) continue
            if (!isFacultyFree(f.id, dayIdx, slot)) continue
            chosenFaculty = f
            break
          }
        }

        if (!chosenFaculty) continue

        // find room: match type (Lecture Hall for Theory, Lab for Practical)
        const desiredType = (course.category || '').toLowerCase().includes('practical') ? 'Lab' : 'Lecture Hall'
        const suitableRooms = classrooms.filter(r => r.type === desiredType && (r.capacity || 0) >= (course.enrolled || 0))
        // if none, fallback to any room with sufficient capacity
        const roomsToTry = suitableRooms.length ? suitableRooms : classrooms.filter(r => (r.capacity || 0) >= (course.enrolled || 0))

  let chosenRoom: any = null
        for (const room of roomsToTry) {
          if (!isRoomFree(room.id, dayIdx, slot)) continue
          chosenRoom = room
          break
        }

        if (!chosenRoom) continue

        // commit
        markFaculty(chosenFaculty.id, dayIdx, slot)
        markRoom(chosenRoom.id, dayIdx, slot)
        entries.push({
          courseCode: course.courseCode,
          courseName: course.courseName,
          facultyId: chosenFaculty.id,
          facultyName: chosenFaculty.name,
          classroomId: chosenRoom.id,
          classroomName: chosenRoom.name,
          day: DAYS[dayIdx],
          slot,
          timeLabel: TIME_LABELS[slot],
          type: course.category || course.type || 'lecture'
        })
        assigned++
      }
    }

    if (assigned < requiredSlots) {
      conflicts.push(`Could not fully schedule ${course.courseCode} (${course.courseName}). Assigned ${assigned}/${requiredSlots} slots.`)
    }
  }

  return {
    id: Date.now().toString(),
    name: `${program} - Semester ${semester}`,
    program,
    semester,
    status: 'draft',
    generatedAt: new Date().toISOString(),
    entries,
    conflicts
  }
}

// Simple validator for generated entries
export function validateTimetable(entries: TimetableEntryOut[]) {
  const conflicts: string[] = []
  // check for faculty or room having two entries at same day+slot
  const facultyMap = new Map<string, Set<string>>() // key: facultyId, value set of day-slot keys
  const roomMap = new Map<string, Set<string>>()

  for (const e of entries) {
    const key = `${e.day}::${e.slot}`
    // faculty
    const fset = facultyMap.get(e.facultyId) || new Set()
    if (fset.has(key)) conflicts.push(`Faculty ${e.facultyName} conflict at ${e.timeLabel} on ${e.day}`)
    fset.add(key)
    facultyMap.set(e.facultyId, fset)

    // room
    const rset = roomMap.get(e.classroomId) || new Set()
    if (rset.has(key)) conflicts.push(`Room ${e.classroomName} conflict at ${e.timeLabel} on ${e.day}`)
    rset.add(key)
    roomMap.set(e.classroomId, rset)
  }

  return { isValid: conflicts.length === 0, conflicts }
}