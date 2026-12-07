import { NextRequest, NextResponse } from 'next/server';
import { queryWeatherForecastsFromDb, getDatabaseStats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const locationParam = searchParams.get('location') || undefined;
    const rawLimit = Number.parseInt(searchParams.get('limit') || '100', 10);
    const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 200) : 100;

    const stats = getDatabaseStats();
    const records = queryWeatherForecastsFromDb(locationParam, limit);

    return NextResponse.json({
      success: true,
      stats,
      count: records.length,
      data: records,
    });
  } catch (error: unknown) {
    console.error('API /api/db error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
