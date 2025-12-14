
import { NextRequest, NextResponse } from 'next/server';
import { foodDatabase } from '@/lib/foodData';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  const lowerQuery = query.toLowerCase();
  const results = foodDatabase.filter(item => 
    item.name.toLowerCase().includes(lowerQuery)
  );

  return NextResponse.json({ results });
}
