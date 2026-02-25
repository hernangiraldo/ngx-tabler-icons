import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { TABLER_ICONS } from './icons.token';
import { IconRegistry } from './types';

export function provideIcons<const T extends IconRegistry>(
  icons: T
): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: TABLER_ICONS,
      useValue: icons,
      multi: true,
    },
  ]);
}
