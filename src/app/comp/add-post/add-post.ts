import { Component} from '@angular/core';
import { Postservice } from '../../service/postservice';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
// import { PostPayload } from '../../PostInter';

@Component({
  standalone: true,
  selector: 'app-add-post',
  imports: [FormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.scss'
})
export class AddPost {
  title : string = "Deepak";
  content : string = "QA";
  
  constructor(private postService: Postservice, private router: Router) {
    // Initialization logic can go here if needed
   
  }
  ngOnInit(): void {}

  onSubmit(){
    const newPost ={
    id: 0, // Assuming the backend will assign an ID
    title: this.title,
    content: this.content};

    this.postService.addPost(newPost).subscribe(() => {
      this.router.navigate(['/blogs']);
    }  );

}}
