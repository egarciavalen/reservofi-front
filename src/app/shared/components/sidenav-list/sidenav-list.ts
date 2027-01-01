import { Component, EventEmitter, inject, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngrx/store';
import { logout } from '../../../auth/state/actions';
import { MatButton, MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-sidenav-list',
  imports: [MatListModule, RouterLink, RouterLinkActive, MatButtonModule],
  templateUrl: './sidenav-list.html',
  styleUrl: './sidenav-list.scss',
})
export class SidenavList implements OnInit {

  private readonly store = inject(Store);
  private isAdmin: boolean = false;

  autenticado: WritableSignal<boolean> = signal(false);
  administrador: WritableSignal<boolean> = signal(false);


  @Output() sidenavClose = new EventEmitter();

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

    // Fuerza a recargar la página para que actualice la barra de navegación
    window.location.reload();
  }

  public onSidenavClose = () => {
    this.sidenavClose.emit();
  }

}
