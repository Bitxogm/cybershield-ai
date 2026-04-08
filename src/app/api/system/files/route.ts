import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { action, filePath } = await req.json();

    if (!action || !filePath) {
      return NextResponse.json({ error: 'Action and filePath are required' }, { status: 400 });
    }

    // Always normalize and check for basic safety (don't go too far outside workspace easily)
    // For Kali, the user might want to read /etc or /var/log, but for now we'll allow path manipulation
    const targetPath = filePath.startsWith('/') ? filePath : path.join(process.cwd(), filePath);

    if (action === 'read') {
      const content = await fs.readFile(targetPath, 'utf-8');
      return NextResponse.json({ content, filePath: targetPath });
    }

    if (action === 'list') {
      const stats = await fs.stat(targetPath);
      if (stats.isDirectory()) {
        const files = await fs.readdir(targetPath);
        return NextResponse.json({ files, directory: targetPath });
      }
      return NextResponse.json({ error: 'Not a directory' }, { status: 400 });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error('Filesystem API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
