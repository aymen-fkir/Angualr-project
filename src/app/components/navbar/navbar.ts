import { Component,inject } from '@angular/core';
import { Confservice } from '../../services/confservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  imports: [RouterLink]
})
export class NavbarComponent {
  serviceConf = inject(Confservice);
  length = this.serviceConf.calculate_length();
  listItems = [
    {name: 'Accueil', route: '/'},
    {name: 'Profil', route: '/profile'},
    {name: 'Conférences', route: '/confs'},
    {name: 'Amis', route: '/friends'},
    {name: 'Notifications', route: '/notif'},
    {name: 'Admin', route: '/admin'}
  ]
  activeTab = 'Accueil';

  setActive(item: string) {
    this.activeTab = item;
  }
}