import { Component, EventEmitter, inject, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import { Store } from '@ngrx/store';
import { logout } from '../../../auth/state/actions';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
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

            console.log(loginResponse.response);

      if (loginResponse.response.token) {
      console.log(loginResponse.response.token);

        this.autenticado.set(true);
        this.administrador.set(this.isAdmin);
      }
    });
  }  

  home(): void {
    this.router.navigateByUrl('home');
  }

  login(): void {
    this.router.navigateByUrl('login');
  }

  register(): void {
    this.router.navigateByUrl('register');
  }

  map(): void {
    this.router.navigateByUrl('mapa');
  }

  salaList(): void {
    this.router.navigateByUrl('sala/list');
  }

  puestoList(): void {
    this.router.navigateByUrl('puesto/list');
  }

  reservaList(): void {
    this.router.navigateByUrl('reserva/list');
  }

  usuarioList(): void {
    this.router.navigateByUrl('usuario/list');
  }

  profile(): void {
    this.router.navigateByUrl('usuario/profile');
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
