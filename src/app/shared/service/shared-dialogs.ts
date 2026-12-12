import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { MessageDialog } from '../components/dialogs/message-dialog/message-dialog';

@Injectable({
  providedIn: 'root',
})
export class SharedDialogs {

  // Servicio shared para la gestión de los diálogos en la vista

  readonly dialog = inject(MatDialog);
  readonly router = inject(Router);

  // *** GESTIÓN DE DIÁLOGOS ***


    abrirDialogoMensajeSinRedireccion(message: string): void {
    const dialogRef = this.dialog.open(MessageDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe(() => {
      // No aplica ninguna acción adicional
    });
  }

  abrirDialogoMensajeConRedireccion(message: string, url: string): void {
    const dialogRef = this.dialog.open(MessageDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe(() => {
      // Redirección a la URL suministrada por el usuario
      console.log(url);
      this.router.navigateByUrl(url);
    });
  }
}
