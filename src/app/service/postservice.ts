import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { Post } from '../comp/post/post';
import { Post } from '../PostInter';
// import { Posts } from '../comp/posts/posts';


@Injectable({
  providedIn: 'root'
})
export class Postservice {

  private apiUrl = 'http://localhost:3000/posts';

  constructor(private http: HttpClient) { }


  getPosts() : Observable<Post[]> {  
    // const url = `${this.apiUrl}`;
  return this.http.get<Post[]>(this.apiUrl);
}

 deletPost(id: number) : Observable<Post> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<Post>(url);
  }

  addPost(post: Post): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, post);
  }

  getPost(id: number) : Observable<Post> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Post>(url);

  }

  editPost(post:Post) : Observable<Post> {
    const url = `${this.apiUrl}/${post.id}`;
    return this.http.put<Post>(url, post);

  }
 
} 
