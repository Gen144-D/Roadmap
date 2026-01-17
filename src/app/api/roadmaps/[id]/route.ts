import { NextRequest, NextResponse } from 'next/server';
import { mongoService } from '@/lib/db/mongodb';
import type { ApiResponse } from '@/types/comprehensive';

// GET /api/roadmaps/[id] - Fetch specific roadmap
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const roadmap = await mongoService.getRoadmap(params.id);

    if (!roadmap) {
      return NextResponse.json(
        {
          success: false,
          error: 'Roadmap not found',
          timestamp: Date.now(),
        } as ApiResponse<null>,
        { status: 404 }
      );
    }

    const response: ApiResponse<typeof roadmap> = {
      success: true,
      data: roadmap,
      timestamp: Date.now(),
    };

    // Cache for 24 hours (roadmaps rarely change)
    const headers = new Headers();
    headers.set('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=172800');

    return NextResponse.json(response, { headers });
  } catch (error) {
    console.error('Error fetching roadmap:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch roadmap',
        timestamp: Date.now(),
      } as ApiResponse<null>,
      { status: 500 }
    );
  }
}
