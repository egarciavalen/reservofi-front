import { TestBed } from '@angular/core/testing';

import { SharedDialogs } from './shared-dialogs';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { MessageDialog } from '../components/dialogs/message-dialog/message-dialog';

describe('SharedDialogs', () => {
  let sharedDialogs: SharedDialogs;
  // Definición de un mock para revisar si se está llamando al open()
  let matDialogMock = { open : vi.fn(), close: vi.fn(), afterClosed: vi.fn()};

  beforeEach(() => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialog, useValue: matDialogMock }
      ],
    });
    sharedDialogs = TestBed.inject(SharedDialogs);

    // El afterClosed tiene que devolver algo porque si no da error
    matDialogMock.open.mockReturnValue({ afterClosed: () => of()})
  });

  it('SharedDialogs creado correctamente', () => {
    expect(sharedDialogs).toBeTruthy();
  });

  it('Se llama al diálogo sin redirección correctamente', () => {

    // Arrange (realizado previamente)

    // Act
    sharedDialogs.abrirDialogoMensajeSinRedireccion('Prueba', 'dialogSuccess');

    // Assert
    expect(matDialogMock.open).toHaveBeenCalled();
    expect(matDialogMock.open).toHaveBeenCalledWith(MessageDialog, expect.objectContaining({data: 'Prueba'}));
  });

  it('Se llama al diálogo con redirección correctamente', () => {

    // Arrange (realizado previamente)

    // Act
    sharedDialogs.abrirDialogoMensajeConRedireccion('Prueba redireccion', '/redireccion', 'dialogSuccess');

    // Assert
    expect(matDialogMock.open).toHaveBeenCalled();
    expect(matDialogMock.open).toHaveBeenCalledWith(MessageDialog, expect.objectContaining({data: 'Prueba redireccion'}));
  });
});
