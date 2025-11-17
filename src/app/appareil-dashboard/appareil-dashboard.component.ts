import { Component, OnInit } from '@angular/core';
import { AppareilService } from '../services/appareil.service';
import { Appareil } from '../models/appareil.model';

@Component({
  selector: 'app-appareil-dashboard',
  templateUrl: './appareil-dashboard.component.html',
  styleUrls: ['./appareil-dashboard.component.css']
})
export class AppareilDashboardComponent implements OnInit {
  appareils: Appareil[] = [];
  isAuth = false;

  constructor(private appareilService: AppareilService) {
    setTimeout(() => {
      this.isAuth = true;
    }, 4000);
  }

  ngOnInit() {
    this.appareilService.getAppareils().subscribe((listAppareils) => {
      this.appareils = listAppareils;
    }, (error) => {
      // Si l'API n'est pas disponible, utiliser les données locales
      this.appareils = this.appareilService.appareilList;
    });
  }

  onAllumer() {
    console.log('Allumer tous les appareils');
    this.appareilService.switchOnAll();
  }

  onEteindre() {
    if (confirm('Etes-vous sûr de vouloir éteindre tous vos appareils ?')) {
      this.appareilService.switchOffAll();
    }
  }

  onSwitch(event: {index: number, on: boolean}) {
    if (event.on) {
      this.appareilService.switchOnOne(event.index);
    } else {
      this.appareilService.switchOffOne(event.index);
    }
  }
}
