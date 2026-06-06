import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie';
import { RouterModule, Router } from '@angular/router';
import { SearchBarComponent } from '../search-bar/search-bar';


@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterModule, SearchBarComponent],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css'],
  
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.loadPopularMovies();
  }

  loadPopularMovies() {
    this.movieService.getPopularMovies().subscribe(res => {
      this.movies = res.results;
    });
  }

  searchMovies(query: string) {
    if (!query) {
      this.loadPopularMovies();
    } else {
      this.movieService.searchMovies(query).subscribe(res => this.movies = res.results);
    }
  }

  viewDetails(id: number) {
    this.router.navigate(['/movie', id]);
  }

  addToFavorites(movie: Movie) {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!favs.find((m: Movie) => m.id === movie.id)) {
      favs.push(movie);
      localStorage.setItem('favorites', JSON.stringify(favs));
      alert('Ajouté aux favoris !');
    } else {
      alert('Déjà dans les favoris !');
    }
  }
}
