import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

// Helper to run the Python prediction script
async function runPythonPredictor(sleep: number, heartRate: number, spo2: number) {
  const scriptPath = path.join(process.cwd(), 'scripts', 'manual_predict.py');

  return new Promise((resolve, reject) => {
    const process = spawn('python', [scriptPath, sleep.toString(), heartRate.toString(), spo2.toString()]);

    let output = '';
    let errorOutput = '';

    process.stdout.on('data', (data) => {
      output += data.toString();
    });

    process.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    process.on('close', (code) => {
      if (code !== 0) {
        console.error('Python script error:', errorOutput);
        reject(new Error('Prediction script failed.'));
      } else {
        try {
          const parsed = JSON.parse(output);
          resolve(parsed);
        } catch (err) {
          console.error('Failed to parse Python output:', output);
          reject(new Error('Invalid output from Python script.'));
        }
      }
    });
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sleep, heartRate, spo2 } = body;

    if (
      typeof sleep !== 'number' ||
      typeof heartRate !== 'number' ||
      typeof spo2 !== 'number'
    ) {
      return NextResponse.json({ error: 'Invalid input types' }, { status: 400 });
    }

    const result = await runPythonPredictor(sleep, heartRate, spo2);
    return NextResponse.json(result);
  } catch (err: any) {
    console.error('API Error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
