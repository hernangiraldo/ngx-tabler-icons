import { InjectionToken } from '@angular/core';
import { IconRegistry } from './types';

export const TABLER_ICONS = new InjectionToken<IconRegistry[]>('TABLER_ICONS', {
  factory: () => [],
});
