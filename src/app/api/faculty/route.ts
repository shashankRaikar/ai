import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const department = searchParams.get('department');
    const expertise = searchParams.get('expertise');

    const query: any = {};
    if (department) query.department = department;
    if (expertise) query.expertise = { contains: expertise };

    const faculty = await db.faculty.findMany({
      where: query
    });

    return NextResponse.json(faculty);
  } catch (error) {
    console.error('Error fetching faculty:', error);
    return NextResponse.json(
      { error: 'Failed to fetch faculty' },
      { status: 500 }
    );
  }
}