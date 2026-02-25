import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { provideIcons, ITablerIcon } from 'ngx-tabler-icons';
import { IconHome, IconHomeFilled } from 'ngx-tabler-icons/icons';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, ITablerIcon],
  providers: [
    provideIcons({
      IconHome,
      IconHomeFilled,
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
