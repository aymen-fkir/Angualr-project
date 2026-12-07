import { Component,inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { IConference } from '../../Models/Iconference';
import { Conferencedetails } from '../conferencedetails/conferencedetails';
import { Confservice } from '../../services/confservice';
import { RouterLink, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-conference',
  imports: [UpperCasePipe,DatePipe,NgClass,Conferencedetails,RouterLink,RouterOutlet],
  templateUrl: './conference.html',
  styleUrl: './conference.css',
})
export class Conference {
 confService = inject(Confservice);
 conferences: IConference[] = this.confService.conferences;
 today:Date = new Date();
}
