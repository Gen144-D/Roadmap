import { NextRequest, NextResponse } from 'next/server';
import { mongoService } from '@/lib/db/mongodb';
import type { ApiResponse } from '@/types/comprehensive';

// GET /api/roadmaps - Fetch all roadmaps (with caching)
export async function GET(request: NextRequest) {
  try {
    const roadmaps = await mongoService.getAllRoadmaps();

    const response: ApiResponse<typeof roadmaps> = {
      success: true,
      data: roadmaps,
      timestamp: Date.now(),
    };

    // Cache for 1 hour
    const headers = new Headers();
    headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=7200');

    return NextResponse.json(response, { headers });
  } catch (error) {
    console.error('Error fetching roadmaps:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch roadmaps',
      timestamp: Date.now(),
    };
    return NextResponse.json(response, { status: 500 });
  }
}
