import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private apiUrl = 'http://localhost:5000/api/playlists';

  constructor(private http: HttpClient) {}

  addPlaylist(playlist: any): Observable<any> {
    return this.http.post(this.apiUrl, playlist);
  }

  getPlaylists(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}

