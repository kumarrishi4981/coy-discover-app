import { NextRequest, NextResponse } from 'next/server';
import { recordSwipe } from '@/lib/db';
import { SwipeDirection } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { targetUserId, direction, action } = body;

    if (!targetUserId) {
      return NextResponse.json(
        { success: false, error: 'targetUserId is required' },
        { status: 400 }
      );
    }

    // Support both direction ('left' | 'right') and action ('like' | 'pass')
    let resolvedDirection: SwipeDirection = 'left';
    if (direction === 'right' || action === 'like') {
      resolvedDirection = 'right';
    } else if (direction === 'left' || action === 'pass') {
      resolvedDirection = 'left';
    } else {
      return NextResponse.json(
        { success: false, error: 'Valid direction ("left" | "right") or action ("like" | "pass") required' },
        { status: 400 }
      );
    }

    const result = recordSwipe(targetUserId, resolvedDirection);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error recording swipe:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
