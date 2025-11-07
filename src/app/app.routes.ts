import { Routes } from '@angular/router';
import { SongsComponent } from './components/songs/songs.component';
import { RecommendationsComponent } from './components/recommendations/recommendations';

export const routes: Routes = [
  { path: '', component: SongsComponent },
  { path: 'recommendations', component: RecommendationsComponent }
];
