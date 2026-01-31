import { Routes } from '@angular/router';
import { CreateAccountComponent } from './components/create-account/create-account.component';
import { LoginComponent } from './components/login/login.component';
// import { DashboardComponent } from './components/dashboard/dashboard.component';
// import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  // 默认：进来就是 Register
  { path: '', pathMatch: 'full', component: CreateAccountComponent },

  // 可选：保留 /register 作为同一个页面（更语义化）
  { path: 'register', component: CreateAccountComponent },

  // Sign in 去这里
  { path: 'login', component: LoginComponent },

  // 受保护页面
  // {
  //   path: 'dashboard',
  //   component: DashboardComponent,
  //   canActivate: [authGuard],
  // },

  // 兜底：都回 Register
  { path: '**', redirectTo: '' },
];
