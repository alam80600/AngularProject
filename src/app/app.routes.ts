import { Routes } from '@angular/router';
// import { User } from './user/user';

export const routes: Routes = [
    // { path: 'User', component: User }
    {path:'', loadComponent:()=>import('./user/user').then((c)=>c.User)},
    {path:'User', loadComponent:()=>import('./user2/user2').then((c)=>c.User2)}
];
