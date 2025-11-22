import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from "@angular/material/icon";
import { NgClass } from "@angular/common"

@Component({
  selector: 'app-navigation',
  imports: [RouterLink, MatIcon, NgClass],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation implements OnInit {
  isOpenned!: boolean;

  pageList!: {id: number, link: string, iconName: string, label: string}[];

  ngOnInit(): void {
    this.isOpenned = false;

    this.pageList = [
      {
        id: 1,
        link: "home",
        iconName: "home",
        label:"Accueil"
      },
      {
        id: 2,
        link: "task",
        iconName: "assignment_turned_in",
        label:"Mes taches"
      },
      {
        id: 3,
        link: "schleduling",
        iconName: "alarm_on",
        label:"Calendrier des tâches"
      },
      {
        id: 4,
        link: "user",
        iconName: "people",
        label:"Mon compte"
      }
    ]
    
  }

}
