import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Show {
  id: number;
  name: string;
  premiered: string | null;
  rating: { average: number | null } | null;
  image: { medium: string } | null;
}

interface SearchResult {
  score: number;
  show: Show;
}

interface WatchlistItem {
  serie_id: number;
  titulo_formateado: string;
  es_top: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  title = 'evaluacion-apellido';
  private http = inject(HttpClient);

  searchTerm: string = '';
  searchResults: SearchResult[] = [];
  watchlist: WatchlistItem[] = [];

  ngOnInit() {
    this.loadWatchlist();
  }

  search() {
    const q = (this.searchTerm || '').trim();
    if (!q) return;
    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`;
    this.http.get<SearchResult[]>(url).subscribe({
      next: results => {
        this.searchResults = results ?? [];
      },
      error: err => {
        console.error('Error en la búsqueda TVMaze', err);
        this.searchResults = [];
      }
    });
  }

  toggleWatchlist(show: Show) {
    if (this.isInWatchlist(show.id)) {
      this.removeFromWatchlist(show.id);
    } else {
      this.addToWatchlist(show);
    }
  }

  private addToWatchlist(show: Show) {
    const year = show.premiered ? show.premiered.split('-')[0] : 'Unknown';
    const rating = show.rating?.average ?? null;
    const isTop = rating !== null && rating >= 8.0;

    const item: WatchlistItem = {
      serie_id: show.id,
      titulo_formateado: `${show.name} (${year})`,
      es_top: isTop
    };

    if (!this.isInWatchlist(item.serie_id)) {
      this.watchlist = [...this.watchlist, item];
      this.saveWatchlist();
    }
  }

  private removeFromWatchlist(id: number) {
    this.watchlist = this.watchlist.filter(item => item.serie_id !== id);
    this.saveWatchlist();
  }

  isInWatchlist(id: number): boolean {
    return this.watchlist.some(item => item.serie_id === id);
  }

  private saveWatchlist() {
    try {
      localStorage.setItem('mi_watchlist', JSON.stringify(this.watchlist));
    } catch (e) {
      console.error('Error guardando mi_watchlist en localStorage', e);
    }
  }

  private loadWatchlist() {
    try {
      const stored = localStorage.getItem('mi_watchlist');
      if (stored) {
        this.watchlist = JSON.parse(stored) as WatchlistItem[];
      } else {
        this.watchlist = [];
      }
    } catch (e) {
      console.error('Error leyendo mi_watchlist', e);
      this.watchlist = [];
    }
  }
}