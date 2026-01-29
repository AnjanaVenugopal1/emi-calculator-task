import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Emi } from './pages/emi/emi';
import { Pnf } from './pages/pnf/pnf';

export const routes: Routes = [
    {
        path: 'landingpage', component:LandingPage

    },
    {
        path: '', component:Login

    },
    {
        path: 'register', component:Register

    },
    {
        path: 'emi', component:Emi

    },
    {
        path: '**', component:Pnf

    },

];
