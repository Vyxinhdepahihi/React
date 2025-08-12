
import 'zone.js/node';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideServerRendering } from '@angular/platform-server';

// Xuất hàm default cho Vite SSR
export default function bootstrap() {
  return bootstrapApplication(App, {
    providers: [
      provideServerRendering(),
      provideRouter(routes),
      provideHttpClient(withFetch())
    ]
  });
}
