'use client';

import { useState, useTransition } from 'react';
import { updatePhoto } from '@/app/fotos/actions';
import { Avatar } from '@/components/avatar';

const SIZE = 320;

/** Crops the picture to a centered square and shrinks it, so the upload stays small even from a phone camera. */
async function shrink(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  canvas.getContext('2d')!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, SIZE, SIZE);
  return canvas.toDataURL('image/jpeg', 0.82);
}

export function PhotoPicker({ student }: { student: { id: string; name: string; photoUpdatedAt: Date | null } }) {
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();

  function save(dataUrl: string | null) {
    startTransition(async () => {
      const result = await updatePhoto(student.id, dataUrl);
      setMessage(result.error ?? (dataUrl ? 'Foto salva.' : 'Foto removida.'));
    });
  }

  return (
    <div className="photo-picker">
      <Avatar student={student} size={88} />
      <div className="photo-actions">
        <label className="button small">
          {isPending ? 'Salvando...' : student.photoUpdatedAt ? 'Trocar foto' : 'Adicionar foto'}
          <input
            type="file"
            accept="image/*"
            hidden
            disabled={isPending}
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (!file) return;
              try {
                save(await shrink(file));
              } catch {
                setMessage('Não deu para abrir essa imagem.');
              }
            }}
          />
        </label>
        {student.photoUpdatedAt ? (
          <button type="button" className="button small ghost" disabled={isPending} onClick={() => save(null)}>
            Remover
          </button>
        ) : null}
        <span role="status" className="muted">
          {message}
        </span>
      </div>
    </div>
  );
}
