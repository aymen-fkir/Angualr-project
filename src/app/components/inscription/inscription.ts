import { Component,input,inject,computed } from '@angular/core';
import { Confservice } from '../../services/confservice';

@Component({
  selector: 'app-inscription',
  imports: [],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  confdeatils = inject(Confservice)
  // Option B: Derive lazily with computed()
  id = input.required<string>();
  conference = computed(() => this.confdeatils.getConferenceById(Number(this.id())));

}
