import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AsyncPipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, JsonPipe],
  template: `
    <h2>Dashboard</h2>
    <p>Welcome to the dashboard.</p>
    <section>
      <h3>Weather (public)</h3>
      <pre>{{ weather$ | async | json }}</pre>
    </section>
    <section>
      <h3>Me (protected)</h3>
      <pre>{{ me$ | async | json }}</pre>
    </section>
  `,
})
export class DashboardComponent {
  private readonly http = inject(HttpClient);
  private readonly api = 'http://localhost:5256';

  weather$ = this.http.get(`${this.api}/weatherforecast`);
  me$ = this.http.get(`${this.api}/me`);
}
