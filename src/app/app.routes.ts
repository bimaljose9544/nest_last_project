import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Contact } from './page/contact/contact';
import { Cartpage } from './page/cartpage/cartpage';
import { Menu } from './page/menu/menu';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"menu",
        component:Menu
    },
    {
        path:"cart",
        component:Cartpage
    },
    {
        path:"contact",
        component:Contact
    },
];
