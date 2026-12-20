import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuestoFormDialog } from './puesto-form-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('PuestoFormDialog', () => {
  let component: PuestoFormDialog;
  let fixture: ComponentFixture<PuestoFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PuestoFormDialog],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: {} }     
      ],

    }).compileComponents();

    fixture = TestBed.createComponent(PuestoFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
