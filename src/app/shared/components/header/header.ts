import { Component, EventEmitter, inject, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import { Store } from '@ngrx/store';
import { logout } from '../../../auth/state/actions';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {

  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private isAdmin: boolean = false;

  autenticado: WritableSignal<boolean> = signal(false);
  administrador: WritableSignal<boolean> = signal(false);

  // Para mostrar el menú de forma lateral en la aplicación
  @Output() public sidenavToggle = new EventEmitter();

  ngOnInit() {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.isAdmin = loginResponse.response.isAdmin;

      if (loginResponse.response.token) {
        this.autenticado.set(true);
        this.administrador.set(this.isAdmin);
      }
    });
  }  

  logout(): void {
  
    // Se borran las credenciales guardadas
    this.store.dispatch(logout());
    
    this.autenticado.set(false);
    this.administrador.set(false);

    // Navegación al login
    this.router.navigateByUrl('login');
  }

  public onToggleSidenav = () => {
    this.sidenavToggle.emit();
  }
}
