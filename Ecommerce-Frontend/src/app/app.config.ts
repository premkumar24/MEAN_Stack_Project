import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { authInterceptor } from './Interceptor/auth.interceptor';
import { SocketIoConfig ,SocketIoModule} from 'ngx-socket-io';
import { provideState, provideStore } from '@ngrx/store';
import { EffectsModule, provideEffects } from '@ngrx/effects';
import { UserEffects } from './state/user/user.effects';
import { userReducer } from './state/user/user.reducer';
import { UserState } from './state/user/user.reducer';
import { routes } from './app.routes';
import { DatePipes } from './pipe/date.pipe';

export const socketIoConfig: SocketIoConfig = {
  url: 'http://localhost:5000/', options: {}
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    importProvidersFrom(ReactiveFormsModule),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideNoopAnimations(),
    importProvidersFrom(SocketIoModule.forRoot(socketIoConfig)),
    provideStore({user:userReducer}),
    DatePipes
    //provideEffects(UserEffects),
    //importProvidersFrom(EffectsModule.forRoot([UserEffects]))
    
  ]
};


