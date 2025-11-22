import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from './layouts/navigation/navigation';
import { TabBar } from './layouts/tab-bar/tab-bar';

@Component({
  selector: 'app-root',
  imports: [Navigation, TabBar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('todo-app');
}
