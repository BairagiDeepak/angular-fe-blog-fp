import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
// import { mockpostsvar } from '../../mock-posts';
// import { PostInter } from '../../PostInter';
import { Post as Post} from '../post/post';
import { Postservice } from '../../service/postservice';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-posts',
  imports: [NgFor, Post, RouterModule],
  templateUrl: './posts.html',
  styleUrl: './posts.scss'
})


export class Posts implements OnInit {
  postValue: any;
  constructor(private postService: Postservice) {
    // Initialization logic can go here if needed
  }
  ngOnInit(): void {
    this.postService.getPosts().subscribe(retriveData => {
      this.postValue = retriveData;
    });
  }
  // postDelete(Posts: any) {
  //   this.postService.deletPost(Posts.id).subscribe(() => {
  //     this.postValue = this.postValue.filter((p: any) => p.id != Posts.id);
  //   });
  // }
}
