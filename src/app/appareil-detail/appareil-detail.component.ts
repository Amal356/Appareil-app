import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppareilService } from '../services/appareil.service';
import { Appareil } from '../models/appareil.model';

@Component({
  selector: 'app-appareil-detail',
  templateUrl: './appareil-detail.component.html',
  styleUrls: ['./appareil-detail.component.css']
})
export class AppareilDetailComponent implements OnInit {
  appareil: Appareil | null = null;
  index: number | null = null;
  requestedId = '';

  constructor(
    private route: ActivatedRoute,
    private appareilService: AppareilService
  ) { }

  ngOnInit() {
    this.requestedId = this.route.snapshot.params['id'];
    const parsedIndex = Number(this.requestedId);
    if (!Number.isNaN(parsedIndex)) {
      this.index = parsedIndex;
      this.appareil = this.appareilService.appareilList[this.index] ?? null;
    } else {
      this.loadFromApi(this.requestedId);
    }
  }

  private loadFromApi(id: string) {
    this.appareilService.getAppareilById(id).subscribe(
      (appareil) => (this.appareil = appareil),
      () => {
        const fallback = this.appareilService.appareilList.find((item) => item._id === id) || null;
        this.appareil = fallback;
      }
    );
  }
}
