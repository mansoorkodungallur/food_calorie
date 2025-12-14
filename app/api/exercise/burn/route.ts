
import { NextRequest, NextResponse } from 'next/server';

const MET_VALUES = {
  walking: 3.5,    // ~3.5 mph
  running: 9.8,    // ~6 mph
  cycling: 7.5,    // ~13 mph
  swimming: 8.0    // moderate
};

const SPEEDS_MPH = {
  walking: 3.5,
  running: 6.0,
  cycling: 13.0,
  swimming: 1.5 // Rough estimate for swimming (very dependent on skill)
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const caloriesStr = searchParams.get('calories');
  const weightStr = searchParams.get('weight');

  if (!caloriesStr) {
    return NextResponse.json({ error: 'Calories parameter is required' }, { status: 400 });
  }

  const calories = parseFloat(caloriesStr);
  const weight = weightStr ? parseFloat(weightStr) : 70; // Default 70kg

  if (isNaN(calories)) {
     return NextResponse.json({ error: 'Invalid calories' }, { status: 400 });
  }

  const calculateMinutes = (met: number) => Math.round(calories / (met * weight * 0.0175));
  
  const calculateDistanceKm = (minutes: number, speedMph: number) => {
    const hours = minutes / 60;
    const miles = hours * speedMph;
    return (miles * 1.60934).toFixed(1) + ' km';
  };

  const walkMin = calculateMinutes(MET_VALUES.walking);
  const runMin = calculateMinutes(MET_VALUES.running);
  const cycleMin = calculateMinutes(MET_VALUES.cycling);
  const swimMin = calculateMinutes(MET_VALUES.swimming);

  return NextResponse.json({
    walking: { minutes: walkMin, distance: calculateDistanceKm(walkMin, SPEEDS_MPH.walking) },
    running: { minutes: runMin, distance: calculateDistanceKm(runMin, SPEEDS_MPH.running) },
    cycling: { minutes: cycleMin, distance: calculateDistanceKm(cycleMin, SPEEDS_MPH.cycling) },
    swimming: { minutes: swimMin, laps: Math.round(swimMin * 2) + ' laps (25m)' } // Dummy lap calc
  });
}
