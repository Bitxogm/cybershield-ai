import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);

export const runtime = 'nodejs';

// Basic safety: list of blocked commands that could be globally destructive
const BLACKLIST = [
  'rm -rf /',
  ':(){ :|:& };:', // fork bomb
  'dd if=/dev/zero',
  'mkfs'
];

export async function POST(req: NextRequest) {
  try {
    const { command } = await req.json();

    if (!command) {
      return NextResponse.json({ error: 'No command provided' }, { status: 400 });
    }

    // Check blacklist
    if (BLACKLIST.some(b => command.includes(b))) {
      return NextResponse.json({ error: 'Command blocked by security policy' }, { status: 403 });
    }

    console.log(`Executing: ${command}`);

    // Execute the command in the local shell
    const { stdout, stderr } = await execPromise(command, { timeout: 30000 });

    return NextResponse.json({
      stdout,
      stderr,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Terminal Execution Error:', error);
    return NextResponse.json({ 
      error: error.message,
      stderr: error.stderr || '',
      stdout: error.stdout || ''
    }, { status: 500 });
  }
}
