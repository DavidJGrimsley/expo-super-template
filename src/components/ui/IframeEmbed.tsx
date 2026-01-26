import React from 'react';

import { Frame } from '@/src/components/Frame';

type IframeEmbedProps = {
  src: string;
  title?: string;
};

export function IframeEmbed({ src, title = 'Embedded content' }: IframeEmbedProps) {
  return <Frame src={src} title={title} height="85%" />;
}
