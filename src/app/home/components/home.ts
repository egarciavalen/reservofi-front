import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { DataGraph } from '../../shared/components/grahps/data-graph/data-graph';
import { UsuarioService } from '../../usuario/services/usuario-service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialog } from '../../shared/components/dialogs/message-dialog/message-dialog';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-home',
  imports: [DataGraph],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  
  private readonly usuarioService = inject(UsuarioService);
  private readonly store = inject(Store);
  private isAdmin: boolean = false;
 

  administrador: WritableSignal<boolean> = signal(false);

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  async ngOnInit(): Promise<void> {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.isAdmin = loginResponse.response.isAdmin;
      this.administrador.set(this.isAdmin);
    });
  }
  
}
