import { Component } from '@angular/core';
import { calculateExperience } from '../../shared/experience.utils';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  experience = calculateExperience();
}
