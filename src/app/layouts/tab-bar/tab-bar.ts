import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
@Component({
  selector: 'app-tab-bar',
  imports: [MatIcon],
  templateUrl: './tab-bar.html',
  styleUrl: './tab-bar.scss',
})
export class TabBar {
  navigateTo(page: string) {
    alert(`Navigate to ${page}'s page`);
  }
}
