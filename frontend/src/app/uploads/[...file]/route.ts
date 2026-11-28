import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { API_ORIGIN } from '@/lib/config';

export async function GET(
  _request: NextRequest,
  { params }: { params: { file: string[] } }
) {
  try {
    const fileSegments = params.file || [];
    const filename = fileSegments.join('/');

    // Check frontend uploads first
    const frontendPath = path.resolve(process.cwd(), 'public/uploads', filename);
    const backendPath = path.resolve(process.cwd(), '../backend/public/uploads', filename);

    let targetPath = '';
    if (fs.existsSync(frontendPath)) {
      targetPath = frontendPath;
    } else if (fs.existsSync(backendPath)) {
      targetPath = backendPath;
    }

    if (targetPath) {
      const buffer = fs.readFileSync(targetPath);
      const ext = path.extname(filename).toLowerCase();
      let contentType = 'application/octet-stream';

      if (ext === '.png') contentType = 'image/png';
      else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
      else if (ext === '.webp') contentType = 'image/webp';
      else if (ext === '.svg') contentType = 'image/svg+xml';
      else if (ext === '.gif') contentType = 'image/gif';
      else if (ext === '.pdf') contentType = 'application/pdf';

      return new NextResponse(new Uint8Array(buffer), {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    // Fallback: proxy to configured backend API origin
    const res = await fetch(`${API_ORIGIN}/uploads/${filename}`);
    if (res.ok) {
      const arrayBuffer = await res.arrayBuffer();
      const contentType = res.headers.get('content-type') || 'application/octet-stream';
      return new NextResponse(new Uint8Array(arrayBuffer), {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    return new NextResponse('File not found', { status: 404 });
  } catch (err: any) {
    return new NextResponse(err.message || 'Error retrieving file', { status: 500 });
  }
}
