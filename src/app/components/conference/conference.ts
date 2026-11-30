import { Component,inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { IConference } from '../../Models/Iconference';
import { Conferencedetails } from '../conferencedetails/conferencedetails';
import { Confservice } from '../../services/confservice';



@Component({
  selector: 'app-conference',
  imports: [UpperCasePipe,DatePipe,NgClass,Conferencedetails],
  templateUrl: './conference.html',
  styleUrl: './conference.css',
})
export class Conference {
 confService = inject(Confservice);
 conferences: IConference[] = this.confService.conferences;
 today:Date = new Date();
}
