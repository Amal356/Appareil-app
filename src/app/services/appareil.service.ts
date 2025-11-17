import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appareil } from '../models/appareil.model';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {
  apiUrl = 'http://localhost:3001/api/appareils/';
  
  appareilList: Appareil[] = [
    { name: 'Machine à laver', status: 'Eteint' },
    { name: 'Tv', status: 'Allumé' },
    { name: 'Climatiseur', status: 'Eteint' },
    { name: 'PC', status: 'Allumé' },
    { name: 'Micro onde', status: 'Eteint' },
    { name: 'Four', status: 'Allumé' },
    { name: 'Aspirateur', status: 'Eteint' }
  ];

  constructor(private http: HttpClient) { }

  getAppareils(): Observable<Appareil[]> {
    return this.http.get<Appareil[]>(this.apiUrl);
  }

  getAppareilById(id: string): Observable<Appareil> {
    return this.http.get<Appareil>(this.apiUrl + id);
  }

  switchOnAll() {
    for (let appareil of this.appareilList) {
      appareil.status = 'Allumé';
    }
  }

  switchOffAll() {
    for (let appareil of this.appareilList) {
      appareil.status = 'Eteint';
    }
  }

  switchOnOne(index: number) {
    this.appareilList[index].status = 'Allumé';
  }

  switchOffOne(index: number) {
    this.appareilList[index].status = 'Eteint';
  }

  addAppareil(appareil: Appareil): Observable<any> {
    return this.http.post(this.apiUrl, appareil);
  }

  updateAppareil(id: string, appareil: Appareil): Observable<any> {
    return this.http.put(this.apiUrl + id, appareil);
  }

  deleteAppareil(id: string): Observable<any> {
    return this.http.delete(this.apiUrl + id);
  }
}
