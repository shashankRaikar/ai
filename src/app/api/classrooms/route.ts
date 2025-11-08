import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const capacity = searchParams.get('minCapacity');

    const query: any = {};
    if (type) query.type = type;
    if (capacity) query.capacity = { gte: parseInt(capacity) };

    const classrooms = await db.classroom.findMany({
      where: query,
      include: {
        timetables: {
          where: {
            timetable: {
              status: 'active'
            }
          }
        }
      }
    });

    return NextResponse.json(classrooms);
  } catch (error) {
    console.error('Error fetching classrooms:', error);
    return NextResponse.json(
      { error: 'Failed to fetch classrooms' },
      { status: 500 }
    );
  }
}