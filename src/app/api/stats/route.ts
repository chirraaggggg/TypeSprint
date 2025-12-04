import { NextResponse } from 'next/server';

export async function GET() {
    // Here you would typically fetch user statistics from a database or other storage
    const stats = {
        totalTests: 10,
        averageWPM: 75,
        averageAccuracy: 95,
    };

    return NextResponse.json(stats);
}

export async function POST(request: Request) {
    const data = await request.json();
    // Here you would typically save the statistics to a database or other storage
    // For example: await saveStatsToDatabase(data);

    return NextResponse.json({ message: 'Statistics saved successfully' }, { status: 201 });
}