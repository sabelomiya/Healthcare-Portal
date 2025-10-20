import { NextRequest, NextResponse } from 'next/server';

const mockResponses = [
  "Based on your recent biometric data, your heart rate patterns look healthy. Maintaining regular exercise and adequate sleep will help keep your cardiovascular health in good shape.",
  "Your step count has been consistent! To optimize your activity levels, consider adding short walks after meals, which can also help with digestion and blood sugar regulation.",
  "Sleep is crucial for recovery and overall health. Your average sleep duration looks good, but try to maintain consistency in your sleep schedule for even better results.",
  "Staying hydrated is essential for all bodily functions. Aim for at least 8 glasses of water daily, and increase intake during exercise or hot weather.",
  "Regular monitoring of your biometrics is excellent for preventive health. If you notice any unusual patterns, don't hesitate to consult with your healthcare provider.",
  "Balanced nutrition, regular physical activity, and adequate rest are the three pillars of good health. Your current trends suggest you're on the right track!",
];

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Invalid prompt' },
        { status: 400 }
      );
    }

    const delay = 600 + Math.random() * 300;
    await new Promise(resolve => setTimeout(resolve, delay));

    const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];

    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in AI route:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}