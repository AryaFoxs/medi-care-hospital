import { NextRequest, NextResponse } from 'next/server';
import { services } from '@/lib/data/services';
import { rateLimit, getClientIP, rateLimitConfigs } from '@/lib/rateLimit';
import type { ApiResponse } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // Rate limiting
  const clientIP = getClientIP(request.headers);
  const rateLimitResult = rateLimit(`services:${clientIP}`, rateLimitConfigs.default);
  
  if (!rateLimitResult.success) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const isActive = searchParams.get('isActive');

  let filteredServices = [...services];

  // Filter by category
  if (category) {
    filteredServices = filteredServices.filter(
      (service) => service.title.toLowerCase().includes(category.toLowerCase())
    );
  }

  // Filter by active status (mock - assume all active for now)
  if (isActive === 'true') {
    // All services are active in mock data
  }

  return NextResponse.json({
    success: true,
    data: filteredServices,
    total: filteredServices.length,
  }, {
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
    }
  });
}
