import type { ComponentType } from 'react';

type Work = ComponentType<{ still?: boolean }>;

const works = import.meta.glob<Work>('../works/*.tsx', { import: 'default', eager: true });

export const workOf = (slug: string): Work | undefined => works[`../works/${slug}.tsx`];
