# ngx-tabler-icons

Angular library to use [Tabler Icons](https://tabler-icons.io/) with a single component: `i-tabler-icon`.

## Compatibility

| Angular | ngx-tabler-icons |
| --- | --- |
| 20 - 21 | 3.x |

## Install

```bash
npm install ngx-tabler-icons
```

## Quick Start (Standalone)

Register only the icons you need in `app.config.ts`:

```ts
import { ApplicationConfig } from '@angular/core';
import { provideIcons } from 'ngx-tabler-icons';
import { IconHeartFilled, IconHome, IconUser } from 'ngx-tabler-icons/icons';

export const appConfig: ApplicationConfig = {
  providers: [
    provideIcons({
      IconHome,
      IconUser,
      IconHeartFilled,
    }),
  ],
};
```

Use the component in your feature component:

```ts
import { Component } from '@angular/core';
import { ITablerIcon } from 'ngx-tabler-icons';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ITablerIcon],
  template: `
    <i-tabler-icon name="home" />
    <i-tabler-icon name="user" [size]="20" />
    <i-tabler-icon name="heart-filled" [size]="22" />
  `,
})
export class ExampleComponent {}
```

## Inputs

| Input | Type | Default | Notes |
| --- | --- | --- | --- |
| `name` | `IconName` | required | Kebab-case icon name (`home`, `heart-filled`, etc.) |
| `size` | `number` | `24` | Width and height in px |
| `strokeWidth` | `number` | `1.5` | For `-filled` icons it is forced to `0` |

## Typed icon names

The library exports:

- `IconName`: union of all generated icon names.
- `IconNameFromRegistry<T>`: derive names from your provided icon object.

```ts
import { IconNameFromRegistry } from 'ngx-tabler-icons';
import { IconHome, IconUser } from 'ngx-tabler-icons/icons';

const appIcons = {
  IconHome,
  IconUser,
} as const;

type AppIconName = IconNameFromRegistry<typeof appIcons>; // 'home' | 'user'
```

## NgModule usage

If your app still uses NgModules, register providers in your module and import `ITablerIcon` where needed.

```ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideIcons } from 'ngx-tabler-icons';
import { IconHome } from 'ngx-tabler-icons/icons';

@NgModule({
  imports: [BrowserModule],
  providers: [provideIcons({ IconHome })],
})
export class AppModule {}
```

## Update/generate icon sources (maintainers)

This project generates icon constants from the upstream GitHub repo (`tabler/tabler-icons`) using:

```bash
npm run generate:icons
```

What it reads:

- `icons/outline`
- `icons/filled`

Generated outputs:

- `projects/ngx-tabler-icons/icons/svg/*`
- `projects/ngx-tabler-icons/icons/index.ts`
- `projects/ngx-tabler-icons/src/lib/icon-names.generated.ts`

Optional env vars:

- `TABLER_ICONS_REF` (default: `main`)
- `TABLER_ICONS_OWNER` (default: `tabler`)
- `TABLER_ICONS_REPO` (default: `tabler-icons`)

Example:

```bash
TABLER_ICONS_REF=v3.37.1 npm run generate:icons
```

## Migration from old API

If you were using generated components like `<i-tabler-2fa>` or modules like `ITabler2faModule`, migrate to:

- `provideIcons({ IconXxx })`
- `<i-tabler-icon name="xxx">`

## Contributing

PRs and issues are welcome.
