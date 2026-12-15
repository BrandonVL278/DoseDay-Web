import { Routes } from '@angular/router';

import { authGuard } from './core/auth/auth.guard';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { TrackedItemsPageComponent } from './features/tracked-items/pages/tracked-items-page/tracked-items-page.component';
import { SchedulesPageComponent } from './features/schedules/pages/schedules-page/schedules-page.component';
import { ConsumptionPageComponent } from './features/consumption/pages/consumption-page/consumption-page.component';

export const routes: Routes = [
  { path: 'auth/login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard], },
  { path: 'items', component: TrackedItemsPageComponent, canActivate: [authGuard], },
  { path: 'schedules', component: SchedulesPageComponent, canActivate: [authGuard], },
  { path: 'consumption', component: ConsumptionPageComponent, canActivate: [authGuard],},
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },
  { path: '**', redirectTo: 'auth/login' },

];
