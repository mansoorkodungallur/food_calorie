
import { NextRequest, NextResponse } from 'next/server';
import { foodDatabase } from '@/lib/foodData';

export async function POST(_request: NextRequest) {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock response - randomly pick one of the "popular" items or just Pizza
  const popularIds = ['1', '2', '4', '40']; // Big Mac, Pizza, Cheeseburger, Apple
  const randomId = popularIds[Math.floor(Math.random() * popularIds.length)];
  const identifiedFood = foodDatabase.find(f => f.id === randomId) || foodDatabase[0];
  
  const alternatives = foodDatabase
    .filter(f => f.id !== identifiedFood.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 2)
    .map(f => ({ name: f.name, id: f.id }));

  return NextResponse.json({
    id: identifiedFood.id,
    foodName: identifiedFood.name,
    confidence: 0.85 + (Math.random() * 0.14), // 0.85 - 0.99
    alternatives
  });
}
