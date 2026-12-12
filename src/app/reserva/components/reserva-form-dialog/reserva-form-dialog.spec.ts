import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaFormDialog } from './reserva-form-dialog';

describe('ReservaFormDialog', () => {
  let component: ReservaFormDialog;
  let fixture: ComponentFixture<ReservaFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservaFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
