import { Routes } from '@angular/router';
import { CreateAccountComponent } from './components/create-account/create-account.component';
import { LoginComponent } from './components/login/login.component';
// import { DashboardComponent } from './components/dashboard/dashboard.component';
// import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  
  { path: '', pathMatch: 'full', component: CreateAccountComponent },

  
  { path: 'register', component: CreateAccountComponent },

  
  { path: 'login', component: LoginComponent },

  
  // {
  //   path: 'dashboard',
  //   component: DashboardComponent,
  //   canActivate: [authGuard],
  // },

  
  { path: '**', redirectTo: '' },
];
