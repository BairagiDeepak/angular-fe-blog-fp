import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Postservice } from '../../service/postservice';
import { FormsModule } from '@angular/forms';
import { Post } from '../../PostInter'; 


@Component({
  selector: 'app-edit-post',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-post.html',
  styleUrls: ['./edit-post.scss']
})
export class EditPost implements OnInit {
  // post:any = {};
  id?: number;
  title?: string ;
  content?: string;
  

  constructor(private postService:Postservice ,
    private route: ActivatedRoute, 
    private router:Router) {}

  ngOnInit(): void {
    this.route.params.subscribe((parameter) => {this.postService.
    getPost(parameter['id']).subscribe((retriveData :Post ) => {
      // this.post = retrivedPost;
          this.id = retriveData.id;       
          this.title = retriveData.title;   
          this.content = retriveData.content; 

  });
  
  });
  
}

// refreshComponent(): void {
//             this.router.navigateByUrl(this.router.url);
//           }

  onSubmit() {
    const updatePost : Post = {
      id: this.id!,
      title: this.title!,
      content: this.content!
    };
    this.postService.editPost(updatePost).subscribe(() => {
      this.router.navigate(['/blogs']);
    });
  }
  
}
