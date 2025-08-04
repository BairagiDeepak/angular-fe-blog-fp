import { Component } from '@angular/core';
import { Posts } from '../posts/posts';

@Component({
  selector: 'app-blogs',
  imports: [Posts],
  templateUrl: './blogs.html',
  styleUrl: './blogs.scss'
})
export class Blogs {

}
