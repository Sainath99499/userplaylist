import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private BASE_URL = 'http://localhost:5000/api'; // ✅ Must match backend port

  constructor(private http: HttpClient) {}

  // ✅ Get all songs
  getAllSongs(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/songs`);
  }

  // ✅ Add a new song
  addSong(songData: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/songs`, songData);
  }

  // ✅ Get recommendations by tag (this was missing)
  getRecommendations(tag: string): Observable<any> {
    return this.http.get(`${this.BASE_URL}/recommend/${tag}`);
  }
}


