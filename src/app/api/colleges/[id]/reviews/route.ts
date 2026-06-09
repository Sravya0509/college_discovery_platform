import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { author, rating, comment } = body;

    // Validation
    if (!author || !author.trim()) {
      return NextResponse.json({ error: 'Author name is required' }, { status: 400 });
    }
    const parsedRating = parseInt(rating, 10);
    if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      return NextResponse.json({ error: 'Rating must be an integer between 1 and 5' }, { status: 400 });
    }
    if (!comment || !comment.trim()) {
      return NextResponse.json({ error: 'Comment content is required' }, { status: 400 });
    }

    // Check if college exists
    const college = await db.college.findFirst({
      where: {
        OR: [
          { id: id },
          { slug: id }
        ]
      }
    });

    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 });
    }

    // Save review
    const newReview = await db.review.create({
      data: {
        author: author.trim(),
        rating: parsedRating,
        comment: comment.trim(),
        collegeId: college.id,
      },
    });

    // Recalculate college aggregate rating
    const allReviews = await db.review.findMany({
      where: { collegeId: college.id },
      select: { rating: true },
    });

    const totalRating = allReviews.reduce((sum, rev) => sum + rev.rating, 0);
    const averageRating = parseFloat((totalRating / allReviews.length).toFixed(1));

    // Update college
    await db.college.update({
      where: { id: college.id },
      data: { rating: averageRating },
    });

    return NextResponse.json({
      review: newReview,
      newAverageRating: averageRating,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Error adding review API:', error);
    return NextResponse.json(
      { error: 'Failed to add review', details: error.message },
      { status: 500 }
    );
  }
}
