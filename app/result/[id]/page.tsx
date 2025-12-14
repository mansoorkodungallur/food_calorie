
'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';

interface FoodData {
    id: string;
    name: string;
    calories: number;
    servingSize: number;
    servingUnit: string;
}

interface ExerciseBurn {
    minutes: number;
    distance?: string;
    laps?: string;
}

interface Exercises {
    walking: ExerciseBurn;
    running: ExerciseBurn;
    cycling: ExerciseBurn;
    swimming: ExerciseBurn;
}

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [food, setFood] = useState<FoodData | null>(null);
  const [servingSize, setServingSize] = useState<'S' | 'M' | 'L' | 'custom'>('M');
  const [customGrams, setCustomGrams] = useState<number>(0);
  const [exercises, setExercises] = useState<Exercises | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/food/${id}`)
      .then(res => res.json())
      .then(data => {
        setFood(data);
        setCustomGrams(data.servingSize);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [id]);

  const currentCalories = food ? (() => {
    if (servingSize === 'S') return Math.round(food.calories * 0.5);
    if (servingSize === 'M') return food.calories;
    if (servingSize === 'L') return Math.round(food.calories * 1.5);
    if (servingSize === 'custom') return Math.round((food.calories / food.servingSize) * customGrams);
    return food.calories;
  })() : 0;

  useEffect(() => {
    if (currentCalories > 0) {
      fetch(`/api/exercise/burn?calories=${currentCalories}`)
        .then(res => res.json())
        .then(data => setExercises(data))
        .catch(err => console.error(err));
    }
  }, [currentCalories]);

  if (loading || !food) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-10">
      {/* Header */}
      <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center">
        <Link href="/" className="text-gray-500 font-medium">← Back</Link>
        <span className="ml-auto font-bold text-orange-600">CalorieBurn</span>
      </div>

      <div className="p-6 max-w-md mx-auto">
        {/* Food Info */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 text-center">
            <div className="text-6xl mb-4">🍽️</div>
            <h1 className="text-2xl font-bold mb-1">{food.name}</h1>
            <div className="text-4xl font-extrabold text-orange-600 my-4">
                🔥 {currentCalories} <span className="text-lg font-normal text-gray-500">kcal</span>
            </div>
            
            {/* Serving Size Selector */}
            <div className="mt-6">
                <p className="text-gray-500 text-sm mb-2 uppercase tracking-wide">Serving Size</p>
                <div className="flex justify-center gap-2 mb-3">
                    {['S', 'M', 'L'].map((size) => (
                        <button
                            key={size}
                            onClick={() => setServingSize(size as 'S' | 'M' | 'L')}
                            className={`w-12 h-12 rounded-full font-bold transition-colors ${
                                servingSize === size 
                                ? 'bg-orange-500 text-white shadow-md' 
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                        >
                            {size}
                        </button>
                    ))}
                    <button
                        onClick={() => setServingSize('custom')}
                        className={`h-12 px-4 rounded-full font-bold transition-colors ${
                            servingSize === 'custom' 
                            ? 'bg-orange-500 text-white shadow-md' 
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                        Custom
                    </button>
                </div>
                {servingSize === 'custom' && (
                    <div className="flex items-center justify-center gap-2">
                        <input 
                            type="number" 
                            value={customGrams}
                            onChange={(e) => setCustomGrams(parseFloat(e.target.value) || 0)}
                            className="w-20 p-2 border border-gray-300 rounded-lg text-center"
                        />
                        <span className="text-gray-500">{food.servingUnit}</span>
                    </div>
                )}
                {servingSize !== 'custom' && (
                    <p className="text-gray-400 text-sm">
                        {servingSize === 'S' && 'Half serving'}
                        {servingSize === 'M' && `Standard serving (${food.servingSize} ${food.servingUnit})`}
                        {servingSize === 'L' && 'Large serving (1.5x)'}
                    </p>
                )}
            </div>
        </div>

        {/* Exercise Equivalents */}
        <div className="space-y-4">
            <h3 className="font-bold text-gray-700 uppercase tracking-wide text-sm mb-2">To burn this, you need:</h3>
            
            {exercises ? (
                <>
                    <ExerciseCard 
                        icon="🚶" 
                        name="Walking" 
                        time={exercises.walking.minutes} 
                        distance={exercises.walking.distance} 
                        color="bg-green-100 text-green-800"
                        barColor="bg-green-500"
                    />
                    <ExerciseCard 
                        icon="🏃" 
                        name="Running" 
                        time={exercises.running.minutes} 
                        distance={exercises.running.distance} 
                        color="bg-yellow-100 text-yellow-800"
                        barColor="bg-yellow-500"
                    />
                    <ExerciseCard 
                        icon="🚴" 
                        name="Cycling" 
                        time={exercises.cycling.minutes} 
                        distance={exercises.cycling.distance} 
                        color="bg-blue-100 text-blue-800"
                        barColor="bg-blue-500"
                    />
                    <ExerciseCard 
                        icon="🏊" 
                        name="Swimming" 
                        time={exercises.swimming.minutes} 
                        distance={exercises.swimming.laps} 
                        color="bg-cyan-100 text-cyan-800"
                        barColor="bg-cyan-500"
                    />
                </>
            ) : (
                <div className="text-center text-gray-400 py-10">Calculating...</div>
            )}
        </div>

        <div className="mt-8 flex gap-4">
            <Link href="/search" className="flex-1 bg-white border border-gray-300 text-gray-700 p-3 rounded-xl font-bold text-center shadow-sm">
                🔄 New Search
            </Link>
            <Link href="/camera" className="flex-1 bg-orange-600 text-white p-3 rounded-xl font-bold text-center shadow-md">
                📷 New Photo
            </Link>
        </div>
      </div>
    </div>
  );
}

interface ExerciseCardProps {
    icon: string;
    name: string;
    time: number;
    distance?: string;
    color: string;
    barColor: string;
}

function ExerciseCard({ icon, name, time, distance, color, barColor }: ExerciseCardProps) {
    // Calculate width relative to max expected time (e.g. 120 mins)
    const widthPercentage = Math.min(100, (time / 120) * 100);

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${color}`}>
                {icon}
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-gray-800">{name}</span>
                    <span className="font-bold text-lg">{time} <span className="text-sm font-normal text-gray-500">min</span></span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5 mb-1">
                    <div className={`${barColor} h-2.5 rounded-full`} style={{ width: `${widthPercentage}%` }}></div>
                </div>
                <div className="text-xs text-gray-400 text-right">{distance}</div>
            </div>
        </div>
    );
}
