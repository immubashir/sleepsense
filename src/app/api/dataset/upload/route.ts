import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import { spawn } from 'child_process';

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get('file') as File;

  

  if (!file || !file.name.endsWith('.csv')) {
    return NextResponse.json({ error: 'Invalid or missing CSV file' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadPath = path.resolve('./uploads/dataset.csv');
  await writeFile(uploadPath, buffer);

  try {
    const scriptPath = path.resolve('./scripts/train_model.py');

    const result = await new Promise<string>((resolve, reject) => {
      const py = spawn('python', [scriptPath, uploadPath]);

      let output = '';
      py.stdout.on('data', (data) => (output += data.toString()));
      py.stderr.on('data', (data) => console.error('Python error:', data.toString()));

      py.on('close', (code) => {
        if (code !== 0) return reject(new Error('Python script failed'));
        resolve(output);
      });
    });

    return NextResponse.json({ message: result.trim() });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
