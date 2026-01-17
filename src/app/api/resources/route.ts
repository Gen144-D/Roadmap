import { NextRequest, NextResponse } from 'next/server';
import { mongoService } from '@/lib/db/mongodb';
import type { ApiResponse, PaginatedResponse, Resource } from '@/types/comprehensive';

// GET /api/resources - Get resources for a topic
export async function GET(request: NextRequest) {
  try {
    const roadmapId = request.nextUrl.searchParams.get('roadmapId');
    const topicId = request.nextUrl.searchParams.get('topicId');

    if (!roadmapId || !topicId) {
      return NextResponse.json(
        {
          success: false,
          error: 'roadmapId and topicId query parameters required',
          timestamp: Date.now(),
        } as ApiResponse<null>,
        { status: 400 }
      );
    }

    const resources = await mongoService.getResourcesForTopic(roadmapId, topicId);

    const response: ApiResponse<Resource[]> = {
      success: true,
      data: resources,
      message: `Found ${resources.length} resources`,
      timestamp: Date.now(),
    };

    // Cache for 6 hours
    const headers = new Headers();
    headers.set('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=43200');

    return NextResponse.json(response, { headers });
  } catch (error) {
    console.error('Error fetching resources:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch resources',
        timestamp: Date.now(),
      } as ApiResponse<null>,
      { status: 500 }
    );
  }
}

// POST /api/resources - Submit new resource (community contribution)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { roadmapId, topicId, title, type, url, difficulty, tags } = body;

    if (!roadmapId || !topicId || !title || !type || !url) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          timestamp: Date.now(),
        } as ApiResponse<null>,
        { status: 400 }
      );
    }

    const resourceId = await mongoService.submitResource({
      title,
      type,
      url,
      difficulty: difficulty || 'Intermediate',
      tags: tags || [],
      upvotes: 0,
      downvotes: 0,
      author: 'Community',
      approved: false, // Requires moderation
      roadmapId,
      topicId,
    });

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id: resourceId },
      message: 'Resource submitted for review',
      timestamp: Date.now(),
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error submitting resource:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit resource',
        timestamp: Date.now(),
      } as ApiResponse<null>,
      { status: 500 }
    );
  }
}

// PUT /api/resources/[id]/vote - Upvote/downvote resource
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { action } = await request.json();

    if (action === 'upvote') {
      await mongoService.upvoteResource(params.id);
    } else if (action === 'downvote') {
      await mongoService.downvoteResource(params.id);
    } else {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid action. Use "upvote" or "downvote"',
          timestamp: Date.now(),
        } as ApiResponse<null>,
        { status: 400 }
      );
    }

    const response: ApiResponse<null> = {
      success: true,
      message: 'Vote recorded',
      timestamp: Date.now(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error voting on resource:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to record vote',
        timestamp: Date.now(),
      } as ApiResponse<null>,
      { status: 500 }
    );
  }
}
