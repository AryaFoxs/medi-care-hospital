import { NextRequest, NextResponse } from 'next/server';
import { doctors } from '@/lib/data/doctors';
import { rateLimit, getClientIP, rateLimitConfigs } from '@/lib/rateLimit';
import type { ApiResponse, Doctor } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // Rate limiting
  const clientIP = getClientIP(request.headers);
  const rateLimitResult = rateLimit(`doctors:${clientIP}`, rateLimitConfigs.default);
  
  if (!rateLimitResult.success) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Too many requests. Please try again later.' },
      { 
        status: 429,
        headers: {
          'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
          'X-RateLimit-Reset': Math.ceil(rateLimitResult.resetIn / 1000).toString(),
        }
      }
    );
  }

  const { searchParams } = new URL(request.url);
  const specialty = searchParams.get('specialty');
  const search = searchParams.get('search');
  const isActive = searchParams.get('isActive');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');

  let filteredDoctors = [...doctors] as unknown as Doctor[];

  // Filter by specialty
  if (specialty && specialty !== 'Semua Spesialisasi') {
    filteredDoctors = filteredDoctors.filter(
      (doctor) => doctor.specialty.toLowerCase() === specialty.toLowerCase()
    );
  }

  // Filter by search term
  if (search) {
    const searchLower = search.toLowerCase();
    filteredDoctors = filteredDoctors.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(searchLower) ||
        doctor.specialty.toLowerCase().includes(searchLower)
    );
  }

  // Filter by active status
  if (isActive !== null && isActive !== undefined) {
    const activeStatus = isActive === 'true';
    filteredDoctors = filteredDoctors.filter(
      (doctor) => doctor.isActive === activeStatus
    );
  }

  // Pagination
  const total = filteredDoctors.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  const paginatedDoctors = filteredDoctors.slice(offset, offset + limit);

  return NextResponse.json({
    success: true,
    data: paginatedDoctors,
    pagination: {
      total,
      page,
      limit,
      totalPages,
    },
  }, {
    headers: {
      'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
    }
  });
}
