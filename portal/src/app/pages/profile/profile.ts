import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <h2>Profile</h2>
    <p *ngIf="auth.isAuthenticated()">Roles: {{ auth.roles().join(', ') || 'none' }}</p>
  `,
})
export class ProfileComponent {
  protected readonly auth = inject(AuthService);
}
