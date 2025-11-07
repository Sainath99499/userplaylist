import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {

  private BASE_URL = 'http://localhost:5000/api';  // ✅ Must match backend PORT in server.js

  constructor(private http: HttpClient) {}

  // ✅ Fetch all playlists
  getPlaylists(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/playlists`);
  }

  // ✅ Add a new playlist
  addPlaylist(playlistData: any): Observable<any> {
    console.log('📤 Sending playlist to backend:', playlistData); // Debug log
    return this.http.post(`${this.BASE_URL}/playlists`, playlistData);
  }

  // ✅ Fetch songs (optional, if used)
  getSongs(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/songs`);
  }

  // ✅ Add a new song (optional)
  addSong(songData: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/songs`, songData);
  }
}





