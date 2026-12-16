'use client';

import { useEffect, useState } from 'react';

/** The sign-up link for new students, with buttons to copy it or send it through the phone's share sheet. */
export function InviteLink({ code }: { code: string }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setUrl(`${window.location.origin}/convite/${code}`);
    setCanShare(typeof navigator.share === 'function');
  }, [code]);

  async function copy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
  }

  return (
    <div className="form">
      <label className="field">
        Link de cadastro
        <input readOnly value={url} onFocus={(event) => event.currentTarget.select()} />
      </label>
      <div className="row-actions">
        <button type="button" className="button small" onClick={copy} disabled={!url}>
          {copied ? 'Copiado' : 'Copiar link'}
        </button>
        {canShare ? (
          <button type="button" className="button small ghost" onClick={() => navigator.share({ title: 'Cadastro na academia', url })}>
            Enviar
          </button>
        ) : null}
      </div>
    </div>
  );
}
