import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-appareil',
  templateUrl: './appareil.component.html',
  styleUrls: ['./appareil.component.css']
})
export class AppareilComponent {
  @Input() appareilName: string = '';
  @Input() appareilStatus: string = '';
  @Input() index: number = 0;
  @Input() appareilId?: string;
  @Output() switchEvent = new EventEmitter<{index: number, on: boolean}>();

  getStatus() {
    return this.appareilStatus;
  }

  onSwitch(on: boolean) {
    this.switchEvent.emit({index: this.index, on: on});
  }
}
