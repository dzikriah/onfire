import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const activities = await Activity.find({
      userId: (session.user as any).id,
    })
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({ activities });
  } catch (error) {
    console.error('Get Activities API Error:', error);
    return NextResponse.json(
      { error: 'Failed to get activities' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { type, title, description } = await request.json();

    await connectDB();
    const activity = await Activity.create({
      userId: (session.user as any).id,
      type,
      title,
      description,
    });

    return NextResponse.json({ activity });
  } catch (error) {
    console.error('Create Activity API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create activity' },
      { status: 500 }
    );
  }
}