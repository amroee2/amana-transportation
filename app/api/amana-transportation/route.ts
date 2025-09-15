import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://www.amanabootcamp.org/api/fs-classwork-data/amana-transportation');
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
