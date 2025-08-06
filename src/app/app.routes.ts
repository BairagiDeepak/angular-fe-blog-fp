import { Routes } from '@angular/router';
// import { json } from 'node:stream/consumers';
// import { Home } from './comp/home/home';
// import { Blogs } from './comp/blogs/blogs';

export const routes: Routes = [
    {
        path : "",
        loadComponent: () => import('./comp/home/home').then(m => m.Home)
    },
    {
        path : "blogs",
        loadComponent: () => import('./comp/blogs/blogs').then(m => m.Blogs)
    },
    {
        path : "address",
        loadComponent: () => import('./comp/address/address').then(m => m.Address)
    },
    {
        path : "blogs/add-post",
        loadComponent: () => import('./comp/add-post/add-post').then(m => m.AddPost)
    },
    {
        path : "blogs/edit-post/:id",
        loadComponent: () => import('./comp/edit-post/edit-post').then(m => m.EditPost)
    }
];
