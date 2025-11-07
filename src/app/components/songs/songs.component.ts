import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-songs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './songs.component.html',
  styleUrls: ['./songs.component.css']
})
export class SongsComponent implements OnInit {
  songs: any[] = [];
  newSong = { title: '', artist: '', genre: '', tags: '' };
  tagQuery = '';
  recommendations: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    console.log('SongsComponent initialized');
    this.loadSongs();
  }

  loadSongs() {
    this.apiService.getAllSongs().subscribe({
      next: (data) => {
        this.songs = data;
        console.log('✅ Songs loaded from MongoDB:', data);
      },
      error: (err) => console.error('❌ Error loading songs:', err)
    });
  }

  addSong() {
    if (!this.newSong.title || !this.newSong.artist) return;
    const song = {
      ...this.newSong,
      tags: this.newSong.tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean),
      createdAt: new Date().toISOString() // Add timestamp for tracking
    };
    
    console.log('📤 Sending song to backend:', song);
    
    // ✅ Send to backend API
    this.apiService.addSong(song).subscribe({
      next: (data) => {
        console.log('✅ Song saved to MongoDB:', data);
        this.songs.push(data);
        this.newSong = { title: '', artist: '', genre: '', tags: '' };
        // ✅ Reload songs to ensure we have the latest data
        setTimeout(() => this.loadSongs(), 500);
      },
      error: (err) => {
        console.error('❌ Error saving song:', err);
        alert('Failed to save song: ' + (err.error?.message || err.message));
      }
    });
  }

  searchByTag() {
    const query = this.tagQuery.trim();
    if (!query) {
      this.recommendations = [];
      console.log('⚠️ Empty tag query, clearing recommendations');
      return;
    }
    
    console.log('🔎 Searching for tag:', query);
    const normalizedQuery = query.toLowerCase();
    
    // ✅ Use API to fetch recommendations
    this.apiService.getRecommendations(normalizedQuery).subscribe({
      next: (data) => {
        this.recommendations = data;
        console.log('✅ Recommendations found:', data.length, 'songs');
        console.log('📋 Songs:', data);
      },
      error: (err) => {
        console.error('❌ Error fetching recommendations:', err);
        alert('Error searching by tag: ' + (err.error?.message || err.message));
      }
    });
  }
}


