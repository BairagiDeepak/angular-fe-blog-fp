import { Component, signal } from '@angular/core';
import { Header } from './comp/header/header';
import { Footer } from './comp/footer/footer';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-root',
  imports: [Header,Footer,RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-first-project');
}
