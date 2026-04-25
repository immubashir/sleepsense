import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route'; // adjust this if your auth options are elsewhere

const client = new MongoClient(process.env.MONGO_URI || '');
const db = client.db('sleepsense');
const users = db.collection('users');

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { email, name, image } = body;

  if (!email) return NextResponse.json({ error: 'Missing email' }, { status: 400 });

  try {
    await users.updateOne(
      { email },
      { $set: { name, image } },
      { upsert: true }
    );

    return NextResponse.json({ message: 'Profile updated' });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
