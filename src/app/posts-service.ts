import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  path = 'https://jsonplaceholder.typicode.com/';
  http = inject(HttpClient);

  constructor() {}

  getAll() {
    return thi;
  }
}
