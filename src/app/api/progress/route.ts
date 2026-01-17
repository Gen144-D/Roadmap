import { NextRequest, NextResponse } from 'next/server';
import { postgresService } from '@/lib/db/postgres';
import type { ApiResponse, SaveProgressRequest } from '@/types/comprehensive';

// Initialize database on first import
postgresService.connect().catch(console.error);

// POST /api/progress - Save user progress
export async function POST(request: NextRequest) {
  try {
    const body: SaveProgressRequest = await request.json();
    const { userId, roadmapId, topicId, timeSpent } = body;

    if (!userId || !roadmapId || !topicId || timeSpent === undefined) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          timestamp: Date.now(),
        } as ApiResponse<null>,
        { status: 400 }
      );
    }

    const progress = await postgresService.saveProgress(
      userId,
      roadmapId,
      topicId,
      timeSpent
    );

    const response: ApiResponse<typeof progress> = {
      success: true,
      data: progress,
      message: 'Progress saved successfully',
      timestamp: Date.now(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error saving progress:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to save progress',
        timestamp: Date.now(),
      } as ApiResponse<null>,
      { status: 500 }
    );
  }
}

// GET /api/progress/[userId] - Get user progress
export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const roadmapId = request.nextUrl.searchParams.get('roadmapId');

    if (!roadmapId) {
      return NextResponse.json(
        {
          success: false,
          error: 'roadmapId query parameter required',
          timestamp: Date.now(),
        } as ApiResponse<null>,
        { status: 400 }
      );
    }

    const progress = await postgresService.getUserProgress(params.userId, roadmapId);

    const response: ApiResponse<typeof progress> = {
      success: true,
      data: progress || null,
      timestamp: Date.now(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching progress:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch progress',
        timestamp: Date.now(),
      } as ApiResponse<null>,
      { status: 500 }
    );
  }
}
