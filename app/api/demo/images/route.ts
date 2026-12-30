import { NextResponse } from 'next/server';
import { GENERIC_IMAGES, INDUSTRY_IMAGES, pickDemoImages } from '../../../demo-images';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { industry?: unknown } | null;
  const industry = typeof body?.industry === 'string' ? body.industry.trim().slice(0, 100) : '';
  if (!industry) return NextResponse.json({ message: 'Choose an industry.' }, { status: 400 });

  const webhook = process.env.MAKE_IMAGE_SEARCH_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ images: pickDemoImages(industry, []) });

  try {
    const upstream = await fetch(webhook, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ industry }), signal: AbortSignal.timeout(12_000),
    });
    if (!upstream.ok) throw new Error(`Make image workflow returned ${upstream.status}`);
    const data = await upstream.json() as { images?: unknown };
    // The search can return empty slots ("" URLs); pickDemoImages drops them
    // and fills the gaps with curated photos for the industry.
    const images = pickDemoImages(industry, data.images);
    const curated = new Set([...(INDUSTRY_IMAGES[industry] ?? []), ...GENERIC_IMAGES].map((image) => image.regularUrl));
    const filled = images.filter((image) => curated.has(image.regularUrl)).length;
    if (filled > 0) console.warn(JSON.stringify({ event: 'demo.image_search_topped_up', industry, filled }));
    return NextResponse.json({ images });
  } catch (error) {
    console.error(JSON.stringify({ event: 'demo.image_search_failed', message: error instanceof Error ? error.message : 'Unknown error' }));
    return NextResponse.json({ images: pickDemoImages(industry, []) });
  }
}
