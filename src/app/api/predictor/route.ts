import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const exam = searchParams.get('exam') || '';
    const rank = parseInt(searchParams.get('rank') || '0', 10);
    const category = searchParams.get('category') || 'General';
    const state = searchParams.get('state') || '';
    const branch = searchParams.get('branch') || '';

    if (!exam || !rank) {
      return NextResponse.json({ error: 'Exam and rank are required parameters' }, { status: 400 });
    }

    // Determine if the exam uses percentiles (like CAT) or ranks (like JEE/NEET/MET)
    const isPercentileExam = exam.toUpperCase() === 'CAT';

    // Fetch all cutoffs matching the exam and category
    // In real life, cutoffs apply to a specific quota. If student's state matches the college state,
    // they qualify for Home State (HS) quota. Otherwise, they qualify for All India (AI) quota.
    const cutoffs = await db.cutoff.findMany({
      where: {
        exam: exam,
        category: category,
        // Optional branch filtering
        ...(branch ? { branch: { contains: branch } } : {}),
      },
      include: {
        college: {
          select: {
            id: true,
            name: true,
            slug: true,
            location: true,
            state: true,
            fees: true,
            rating: true,
            logoImage: true,
            medianPackage: true,
            highestPackage: true,
          },
        },
      },
    });

    const recommendations = cutoffs
      .map((cutoff) => {
        const isHomeState = state.toLowerCase() === cutoff.college.state.toLowerCase();
        
        // Quota matching logic:
        // If the cutoff is for HS and the student is not from the home state, skip.
        // If the cutoff is for AI, everyone is eligible.
        if (cutoff.quota === 'HS' && !isHomeState) {
          return null;
        }

        let chance = 'Low';
        let probability = 0;

        if (isPercentileExam) {
          // CAT Percentile matching (higher percentile is better)
          // rank here represents the user's percentile multiplied by 100 (e.g. 9850 for 98.5%)
          const diff = rank - cutoff.cutoffRank;

          if (diff >= 0) {
            chance = 'High';
            probability = Math.min(99, 90 + (diff / 20)); // High probability
          } else if (diff >= -200) {
            // within 2 percentile points below cutoff
            chance = 'Medium';
            probability = Math.max(50, 85 + (diff * 0.175)); // 50% to 85%
          } else if (diff >= -500) {
            // within 5 percentile points below cutoff
            chance = 'Low';
            probability = Math.max(15, 49 + (diff * 0.08)); // 15% to 49%
          } else {
            return null; // probability too low
          }
        } else {
          // Rank matching (lower rank is better)
          const ratio = rank / cutoff.cutoffRank;

          if (ratio <= 1.0) {
            chance = 'High';
            // probability: 85% to 99% depending on how much lower the rank is
            probability = Math.min(99, Math.round(99 - (ratio * 14)));
          } else if (ratio <= 1.15) {
            chance = 'Medium';
            // probability: 50% to 85%
            probability = Math.round(85 - ((ratio - 1) * 233));
          } else if (ratio <= 1.3) {
            chance = 'Low';
            // probability: 15% to 50%
            probability = Math.round(50 - ((ratio - 1.15) * 233));
          } else {
            return null; // rank is too high
          }
        }

        return {
          id: cutoff.id,
          branch: cutoff.branch,
          cutoffRank: cutoff.cutoffRank,
          quota: cutoff.quota,
          year: cutoff.year,
          college: cutoff.college,
          chance,
          probability,
        };
      })
      .filter((rec) => rec !== null)
      // Sort by probability descending (best matches first)
      .sort((a, b) => b!.probability - a!.probability);

    return NextResponse.json({
      exam,
      rank,
      category,
      state,
      totalMatches: recommendations.length,
      recommendations,
    });
  } catch (error: any) {
    console.error('Error in predictor API:', error);
    return NextResponse.json(
      { error: 'Failed to predict admission chances', details: error.message },
      { status: 500 }
    );
  }
}
