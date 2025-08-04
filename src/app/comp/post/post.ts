import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Input } from '@angular/core';
import { Postservice } from '../../service/postservice';
import { EventEmitter } from 'node:stream';
import { RouterModule } from '@angular/router';
import { Post as PostInter} from '../../PostInter';


@Component({
  selector: 'app-post',
  imports: [RouterModule],
  templateUrl: './post.html',
  styleUrl: './post.scss'
})
export class Post implements OnInit {
  @Input() post: any;
  // @Input() onDeletePost : EventEmitter<any> = new EventEmitter(); 

  constructor(private postService: Postservice) {
    // Initialization logic can go here if needed
  }
  ngOnInit(): void {}
  onDelete() {  
    this.postService.deletPost(this.post.id).subscribe();
    // this.onDeletePost.emit(this.post);
  }
  
}
