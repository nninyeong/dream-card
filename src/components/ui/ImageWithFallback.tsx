'use client';

import { useCallback, useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { canLoadOriginalImage } from '@/constants/imageSources.mjs';

export default function ImageWithFallback({ alt, src, unoptimized, onError, ...props }: ImageProps) {
  const sourceUrl = typeof src === 'string' ? src : 'default' in src ? src.default.src : src.src;
  const [failedSource, setFailedSource] = useState<string>();
  const useOriginal = unoptimized || failedSource === sourceUrl;

  const handleError = useCallback<NonNullable<ImageProps['onError']>>(
    (event) => {
      if (event.currentTarget.srcset && canLoadOriginalImage(sourceUrl, window.location.origin)) {
        setFailedSource(sourceUrl);
      }

      onError?.(event);
    },
    [onError, sourceUrl],
  );

  return (
    <Image
      {...props}
      alt={alt}
      src={src}
      unoptimized={useOriginal}
      onError={useOriginal ? onError : handleError}
    />
  );
}
