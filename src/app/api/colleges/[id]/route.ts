import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const college = await db.college.findFirst({
      where: {
        OR: [
          { id: id },
          { slug: id }
        ]
      },
      include: {
        courses: true,
        reviews: {
          orderBy: {
            createdAt: 'desc',
          },
        },
        cutoffs: {
          orderBy: [
            { exam: 'asc' },
            { cutoffRank: 'asc' }
          ]
        },
      },
    });

    if (!college) {
      return NextResponse.json(
        { error: 'College not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(college);
  } catch (error: any) {
    console.error('Error fetching college detail API:', error);
    return NextResponse.json(
      { error: 'Failed to fetch college details', details: error.message },
      { status: 500 }
    );
  }
}
