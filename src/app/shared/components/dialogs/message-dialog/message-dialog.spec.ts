import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageDialog } from './message-dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

describe('MessageDialog', () => {
  let component: MessageDialog;
  let fixture: ComponentFixture<MessageDialog>;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageDialog],
      providers: [{ provide: MAT_DIALOG_DATA, useValue: {} }]
    }).compileComponents();

    fixture = TestBed.createComponent(MessageDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('MessageDialog creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('MessageDialog dispone de un botón aceptar', () => {

    //Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const botonAceptar = compiled.querySelector('button') as HTMLButtonElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(botonAceptar).not.toBeNull;
    // botonesList[0] sería el menu
    expect(botonAceptar.textContent).toContain('Aceptar');
  });

});
