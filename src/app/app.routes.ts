import { Routes } from '@angular/router';
import { UserProfileComponent } from './components/user-profile/user-profile';
import { Conference } from './components/conference/conference';
import { Inscription } from './components/inscription/inscription';
import { FriendsListComponent } from './components/friends-list/friends-list';
import { Errorpage } from './components/errorpage/errorpage';

export const routes: Routes = [
  { path: 'profile', component: UserProfileComponent },
  { path: 'friends', component: FriendsListComponent },
  { path: 'confs', component: Conference ,
    children:[{path:'inscription/:id',component:Inscription}]
  },
  { path: '**', component: Errorpage },
];