import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const program = searchParams.get('program');
    const semester = searchParams.get('semester');

    const query: any = {};
    if (program) query.program = program;
    if (semester) query.semester = parseInt(semester);

    const students = await db.user.findMany({
      where: {
        role: 'student',
        ...query
      }
    });

    return NextResponse.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    );
  }
}