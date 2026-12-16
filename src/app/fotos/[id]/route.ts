import { getDb } from '@/db/client';
import { photoAcademyFor } from '@/server/photo-access';
import { getPhoto } from '@/server/photos';
import { getViewer } from '@/server/session';
import { isUuid } from '@/server/viewer';

/** Serves a student photo to the team of their academy and to the student. The `v` query changes on every upload. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const academyId = isUuid(id) ? photoAcademyFor(await getViewer(), id) : null;
  const photo = academyId ? await getPhoto(getDb(), id) : null;
  if (!photo || photo.academyId !== academyId) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(photo.bytes), {
    headers: { 'Content-Type': photo.mimeType, 'Cache-Control': 'private, max-age=31536000, immutable' },
  });
}
