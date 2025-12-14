
'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface Alternative {
    id: string;
    name: string;
}

interface RecognitionResult {
    id: string;
    foodName: string;
    confidence: number;
    alternatives: Alternative[];
}

function CameraContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') || 'camera';
  
  const [analyzing, setAnalyzing] = useState(false);
  const [recognitionResult, setRecognitionResult] = useState<RecognitionResult | null>(null);

  const handleCapture = async () => {
    setAnalyzing(true);
    
    try {
        const res = await fetch('/api/food/recognize', {
            method: 'POST',
        });
        const data = await res.json();
        setRecognitionResult(data);
    } catch (e) {
        console.error(e);
        alert('Error analyzing image');
    } finally {
        setAnalyzing(false);
    }
  };

  const handleConfirm = (id: string) => {
    // Go to result page
    router.push(`/result/${id}`);
  };

  if (recognitionResult) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50 text-gray-900">
            <h2 className="text-2xl font-bold mb-6">We found...</h2>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm text-center mb-6">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-3xl font-extrabold text-orange-600 mb-2">{recognitionResult.foodName}</h3>
                <p className="text-gray-500">Confidence: {Math.round(recognitionResult.confidence * 100)}%</p>
            </div>

            <div className="w-full max-w-sm space-y-3">
                <button 
                    onClick={() => handleConfirm(recognitionResult.id)}
                    className="w-full bg-green-500 text-white p-4 rounded-xl font-bold text-lg shadow-md hover:bg-green-600 transition-colors"
                >
                    Yes, that&apos;s it!
                </button>
                
                <p className="text-center text-gray-500 mt-4 mb-2">Or was it one of these?</p>
                
                {recognitionResult.alternatives.map((alt) => (
                    <button 
                        key={alt.id}
                        onClick={() => handleConfirm(alt.id)}
                        className="w-full bg-white border border-gray-200 text-gray-700 p-3 rounded-xl font-medium shadow-sm hover:bg-gray-50 transition-colors"
                    >
                        {alt.name}
                    </button>
                ))}

                <Link href="/search" className="block text-center text-blue-500 mt-4 p-2">
                    Search manually
                </Link>
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white relative">
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        {analyzing ? (
            <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-500 mb-4"></div>
                <p className="text-xl font-medium">Analyzing food...</p>
            </div>
        ) : (
            <>
                <div className="w-full max-w-md aspect-[3/4] bg-gray-800 rounded-lg flex items-center justify-center mb-8 relative overflow-hidden border-2 border-gray-600">
                   {mode === 'camera' ? (
                       <div className="text-gray-400 text-center p-4">
                           <p className="text-6xl mb-4">📸</p>
                           <p>Camera Viewfinder Simulation</p>
                       </div>
                   ) : (
                       <div className="text-gray-400 text-center p-4">
                           <p className="text-6xl mb-4">🖼️</p>
                           <p>Image Upload Simulation</p>
                       </div>
                   )}
                </div>

                <div className="w-full max-w-sm px-6 pb-10">
                    <button 
                        onClick={handleCapture}
                        className="w-full bg-orange-600 text-white p-5 rounded-full font-bold text-xl shadow-lg hover:bg-orange-700 transition-transform active:scale-95 flex items-center justify-center"
                    >
                        {mode === 'camera' ? '🔘 Capture' : '📤 Upload'}
                    </button>
                    <Link href="/" className="block text-center text-gray-400 mt-6">
                        Cancel
                    </Link>
                </div>
            </>
        )}
      </div>
    </div>
  );
}

export default function CameraPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
            <CameraContent />
        </Suspense>
    );
}
