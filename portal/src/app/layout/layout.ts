import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  path: string;
  roles?: string[];
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
  ],
  template: `
    <mat-sidenav-container class="container">
      <mat-sidenav #sidenav class="sidenav" mode="side" [opened]="true">
        <mat-toolbar color="primary">Portal</mat-toolbar>
        <mat-nav-list>
          <a
            mat-list-item
            *ngFor="let item of visibleItems()"
            [routerLink]="item.path"
            routerLinkActive="active"
            (click)="sidenav.close()"
          >
            <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
            <span matListItemTitle>{{ item.label }}</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar color="primary" class="topbar">
          <button mat-icon-button class="menu-button" (click)="sidenav.toggle()">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="spacer"></span>
          <button *ngIf="auth.isAuthenticated()" mat-button (click)="logout()">
            <mat-icon>logout</mat-icon>
            Logout
          </button>
        </mat-toolbar>
        <div class="content">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [
    `
      .container { height: 100vh; }
      .sidenav { width: 260px; }
      .topbar { position: sticky; top: 0; z-index: 1000; }
      .menu-button { margin-right: 8px; }
      .content { padding: 16px; }
      .spacer { flex: 1 1 auto; }
      a.active { background: rgba(0,0,0,0.08); }
    `,
  ],
})
export class LayoutComponent {
  protected readonly auth = inject(AuthService);

  protected readonly items: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
    { label: 'Profile', icon: 'person', path: '/profile' },
    { label: 'Admin', icon: 'admin_panel_settings', path: '/admin', roles: ['Admin'] },
  ];

  visibleItems(): NavItem[] {
    const roles = this.auth.roles();
    return this.items.filter((i) => !i.roles || i.roles.some((r) => roles.includes(r)));
  }

  logout() { this.auth.logout(); }
}
