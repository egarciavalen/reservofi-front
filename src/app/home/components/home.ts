import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { DataGraph } from '../../shared/components/grahps/data-graph/data-graph';
import { firstValueFrom } from 'rxjs';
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
  private idUsuario: string | null = null;
 

  administrador: WritableSignal<boolean> = signal(false);

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  async ngOnInit(): Promise<void> {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
    });

    try {
      this.administrador.set(await firstValueFrom(this.usuarioService.checkAdmin(this.idUsuario!)));
    } catch (error) {
        if (error instanceof HttpErrorResponse) {
          // TODO: queda pendiente hasta refactorización con REDUX
          //this.abrirDialogoMensaje(error.error);
      }
    }
  }

  // *** GESTIÓN DE DIÁLOGOS ***

  abrirDialogoMensaje(message: string): void {
    const dialogRef = this.dialog.open(MessageDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe(async (result) => {
      // No aplican cambios
    });
  }
}
