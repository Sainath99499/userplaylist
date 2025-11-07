import { Component } from '@angular/core';
import { SongsComponent } from './components/songs/songs.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SongsComponent],
  template: `
    <h1>🎵 Playlist Manager</h1>
    <app-songs></app-songs>
  `,
})
export class AppComponent {}













