'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function DevotionImage({ src, title }: { src: string | null; title: string }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (!src || failedSource === src) {
    return <p role="status" className="rounded bg-slate-100 p-6 text-slate-700">The devotional photo is currently unavailable. You can still read today’s devotion below.</p>;
  }

  return (
    <Image
      src={src}
      alt={title}
      width={3072}
      height={1800}
      priority
      unoptimized
      className="h-auto w-full rounded"
      onError={() => setFailedSource(src)}
    />
  );
}
