import { NextResponse } from 'next/server';

let leaderboard = [];

export async function GET() {
    return NextResponse.json(leaderboard);
}

export async function POST(request) {
    const { name, score } = await request.json();
    leaderboard.push({ name, score });
    leaderboard.sort((a, b) => b.score - a.score);
    return NextResponse.json(leaderboard);
}