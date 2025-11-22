import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
@Component({
  selector: 'app-tab-bar',
  imports: [MatIcon],
  templateUrl: './tab-bar.html',
  styleUrl: './tab-bar.scss',
})
export class TabBar {
  constructor(private router: Router) {}
  navigateTo(page: string) {
    this.router.navigateByUrl(page)
  }
}
