import { ApplicationConfig, provideBrowserGlobalErrorListeners, providePlatformInitializer, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { Form } from '@angular/forms';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),provideHttpClient(withFetch()),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};
