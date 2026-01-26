import React from 'react';

import { ThemedText } from './ThemedText';

export function PrettyText({ text }: { text: string }) {
  return (
    <ThemedText className="typo-display" headingLevel={1} visualHeadingLevel={1}>
      {text}
    </ThemedText>
  );
}


