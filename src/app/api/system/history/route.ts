import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const homeDir = os.homedir();
    const historyPath = path.join(homeDir, '.zsh_history');

    // Read the last 5k of the history file
    const stats = await fs.stat(historyPath);
    const fileSize = stats.size;
    const readSize = Math.min(fileSize, 5000);

    const fd = await fs.open(historyPath, 'r');
    const buffer = Buffer.alloc(readSize);
    await fd.read(buffer, 0, readSize, fileSize - readSize);
    await fd.close();

    const rawContent = buffer.toString('utf-8', 0, readSize);
    
    // Zsh history format: ": 1625064542:0;command"
    const lines = rawContent.split('\n').filter(l => l.trim() !== '');
    const history = lines.map(line => {
      const match = line.match(/^: \d+:\d+;(.*)$/);
      return match ? match[1] : line;
    }).slice(-20);

    return NextResponse.json({
      history,
      count: history.length,
      timestamp: new Date().toISOString()
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error('History API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

