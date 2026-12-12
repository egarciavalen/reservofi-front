import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuestoFormDialog } from './puesto-form-dialog';

describe('PuestoFormDialog', () => {
  let component: PuestoFormDialog;
  let fixture: ComponentFixture<PuestoFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PuestoFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(PuestoFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
