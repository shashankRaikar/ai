import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateTimetable, validateTimetable } from '@/lib/timetable-generator';

export async function GET(req: NextRequest) {
  try {
    const timetables = await db.timetable.findMany({
      include: {
        entries: {
          include: {
            faculty: true,
            classroom: true,
            course: true,
          },
        },
      },
    });
    
    return NextResponse.json(timetables);
  } catch (error) {
    console.error('Error fetching timetables:', error);
    return NextResponse.json(
      { error: 'Failed to fetch timetables' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { program, semester } = body;

  // Generate timetable
  const generatedTimetable = await generateTimetable(program, semester);
  const validation = validateTimetable(generatedTimetable.entries);

    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Generated timetable has conflicts', conflicts: validation.conflicts },
        { status: 400 }
      );
    }

    // Create timetable in database
    const timetable = await db.timetable.create({
      data: {
        name: generatedTimetable.name,
        program: generatedTimetable.program,
        semester: generatedTimetable.semester,
        status: generatedTimetable.status,
        entries: {
          create: generatedTimetable.entries.map(entry => ({
            courseCode: entry.courseCode,
            time: entry.timeLabel,
            day: entry.day,
            type: entry.type,
            facultyId: entry.facultyId,
            classroomId: entry.classroomId
          }))
        }
      },
      include: {
        entries: {
          include: {
            faculty: true,
            classroom: true,
            course: true,
          },
        },
      },
    });

    return NextResponse.json(timetable);
  } catch (error) {
    console.error('Error generating timetable:', error);
    return NextResponse.json(
      { error: 'Failed to generate timetable' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;

    const timetable = await db.timetable.update({
      where: { id },
      data: { status },
      include: {
        entries: {
          include: {
            faculty: true,
            classroom: true,
            course: true,
          },
        },
      },
    });

    return NextResponse.json(timetable);
  } catch (error) {
    console.error('Error updating timetable:', error);
    return NextResponse.json(
      { error: 'Failed to update timetable' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Timetable ID is required' },
        { status: 400 }
      );
    }

    await db.timetable.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting timetable:', error);
    return NextResponse.json(
      { error: 'Failed to delete timetable' },
      { status: 500 }
    );
  }
}