
import { NextRequest, NextResponse } from 'next/server';
import { foodDatabase } from '@/lib/foodData';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = (await params).id;
  const food = foodDatabase.find(f => f.id === id);

  if (!food) {
    return NextResponse.json({ error: 'Food not found' }, { status: 404 });
  }

  return NextResponse.json(food);
}
