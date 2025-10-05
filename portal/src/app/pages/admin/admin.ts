import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  template: `
    <h2>Admin</h2>
    <p>This page is only for Admin role.</p>
  `,
})
export class AdminComponent {}
