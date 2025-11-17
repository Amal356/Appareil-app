import { Component, OnInit } from '@angular/core';
import { AppareilService } from './services/appareil.service';
import { Appareil } from './models/appareil.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'appareils-app';
  isAuth = false;
  appareilList: Appareil[] = [];

  constructor(private appareilService: AppareilService) {
    setTimeout(() => {
      this.isAuth = true;
    }, 4000);
  }

  ngOnInit() {
    this.appareilService.getAppareils().subscribe(
      (listAppareils) => (this.appareilList = listAppareils),
      () => (this.appareilList = this.appareilService.appareilList)
    );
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
}
