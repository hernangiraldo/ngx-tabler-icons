import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  untracked,
} from '@angular/core';
import { TABLER_ICONS } from './icons.token';
import { IconExportName, IconName, IconRegistry } from './types';
import { upperCamelCase } from './utils';

@Component({
  selector: 'i-tabler-icon',
  standalone: true,
  template: `<ng-content />`,
  host: {
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
    '[style.stroke-width]': 'isIconFilled() ? 0 : strokeWidth()',
  },
  styles: [
    `
      :host {
        display: inline-block;
        line-height: 0;
      }

      :host svg {
        width: 100%;
        height: 100%;
        stroke-width: inherit;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ITablerIcon {
  readonly #elem = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly #iconPacks = inject(TABLER_ICONS, { optional: true }) ?? [];

  name = input.required<IconName>();
  size = input<number>(24);
  strokeWidth = input<number>(1.5);

  readonly #icons = computed<IconRegistry>(() =>
    Object.assign({}, ...this.#iconPacks)
  );

  isIconFilled = computed(() => {
    return this.name().endsWith('-filled');
  });

  readonly #svg = computed(() => {
    const iconName = this.name();
    const iconExportName = `Icon${upperCamelCase(iconName)}` as IconExportName;
    return this.#icons()[iconExportName] ?? '';
  });

  readonly #renderSvg = effect(() => {
    const svg = this.#svg();

    untracked(() => {
      this.#elem.nativeElement.innerHTML = svg;
    });
  });
}
