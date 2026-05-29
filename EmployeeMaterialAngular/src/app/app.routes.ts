import { Routes } from '@angular/router';
import { Employee } from './employee/employee';
import { Login } from './login/login';
import { Welcome } from './welcome/welcome';

export const routes: Routes = [
    {path:'employee',component:Employee},
    {path:'login',component:Login},
    {path:'welcome',component:Welcome}
];
