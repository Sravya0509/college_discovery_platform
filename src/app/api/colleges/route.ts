import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Parse params
    const q = searchParams.get('q') || '';
    const state = searchParams.get('state') || '';
    const city = searchParams.get('city') || '';
    const type = searchParams.get('type') || '';
    const degree = searchParams.get('degree') || '';
    const minFees = parseFloat(searchParams.get('minFees') || '0');
    const maxFees = parseFloat(searchParams.get('maxFees') || '999999999');
    const minRating = parseFloat(searchParams.get('minRating') || '0');
    const sort = searchParams.get('sort') || 'popularity'; // popularity, rating_desc, fees_asc, fees_desc, nirf_asc
    
    // For saved colleges filter
    const savedIdsString = searchParams.get('savedIds') || '';
    const savedIds = savedIdsString ? savedIdsString.split(',') : [];

    // Pagination
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '6', 10);
    const skip = (page - 1) * limit;

    // Build Prisma query clauses
    const where: any = {};

    // Filter by saved items if requested
    if (savedIds.length > 0) {
      where.id = { in: savedIds };
    }

    // Text Search
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { location: { contains: q } },
        { overview: { contains: q } },
        { topRecruiters: { contains: q } },
      ];
    }

    // State & City filters
    if (state) {
      where.state = state;
    }
    if (city) {
      where.city = city;
    }

    // Public / Private type filter
    if (type) {
      where.type = type;
    }

    // Fees range filter
    if (minFees > 0 || maxFees < 999999999) {
      where.fees = {
        gte: minFees,
        lte: maxFees,
      };
    }

    // Rating filter
    if (minRating > 0) {
      where.rating = {
        gte: minRating,
      };
    }

    // Degree filter (checks B.Tech, MBA, etc.)
    if (degree) {
      where.courses = {
        some: {
          degree: {
            equals: degree,
          },
        },
      };
    }

    // Sorting
    let orderBy: any = {};
    if (sort === 'rating_desc') {
      orderBy = { rating: 'desc' };
    } else if (sort === 'fees_asc') {
      orderBy = { fees: 'asc' };
    } else if (sort === 'fees_desc') {
      orderBy = { fees: 'desc' };
    } else if (sort === 'nirf_asc') {
      // Small workaround since null NIRF ranks go first/last depending on DB
      orderBy = { nirfRank: 'asc' };
    } else {
      // default: popularity / rating
      orderBy = { rating: 'desc' };
    }

    // Fetch data and count
    const [colleges, totalCount] = await Promise.all([
      db.college.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          courses: {
            select: {
              name: true,
              degree: true,
              fees: true,
            },
          },
        },
      }),
      db.college.count({ where }),
    ]);

    return NextResponse.json({
      colleges,
      pagination: {
        total: totalCount,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
      },
    });
  } catch (error: any) {
    console.error('Error fetching colleges API:', error);
    return NextResponse.json(
      { error: 'Failed to fetch colleges', details: error.message },
      { status: 500 }
    );
  }
}
