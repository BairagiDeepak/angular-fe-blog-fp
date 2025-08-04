import { Component } from '@angular/core';

import { Posts } from '../posts/posts';



@Component({
  selector: 'app-home',
  imports: [ Posts],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
 
}
