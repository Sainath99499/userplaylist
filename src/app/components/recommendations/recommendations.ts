import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recommendations.html',
  styleUrls: ['./recommendations.css']
})
export class RecommendationsComponent implements OnInit {
  recommendations: any[] = []; // <-- fix TS2339 error

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    // example: fetch recommendations for a playlist
    this.api.getRecommendations('playlist123').subscribe({
      next: (data: any) => this.recommendations = data,
      error: (err) => console.error(err)
    });
  }
}

