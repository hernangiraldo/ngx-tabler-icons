import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ITablerIcon } from 'ngx-tabler-icons';

@Component({
  selector: 'i-tabler-root',
  imports: [ITablerIcon],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div>
      <h1>Ngx Tabler Icons</h1>
      <i-tabler-icon name="home" />
    </div>
  `,
})
export class AppComponent {}
