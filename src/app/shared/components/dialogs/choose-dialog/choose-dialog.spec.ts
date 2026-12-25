import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseDialog } from './choose-dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

describe('ChooseDialog', () => {
  let component: ChooseDialog;
  let fixture: ComponentFixture<ChooseDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChooseDialog],
      providers: [{ provide: MAT_DIALOG_DATA, useValue: {} }]
    }).compileComponents();

    fixture = TestBed.createComponent(ChooseDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('ChooseDialog creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('ChooseDialog dispone de una sección con botones', () => {

    //Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const botonesList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(botonesList.length).toBe(2);
    // botonesList[0] sería el menu
    expect(botonesList[0].textContent).toContain('Cancelar');
    expect(botonesList[1].textContent).toContain('Aceptar');
  });

});
