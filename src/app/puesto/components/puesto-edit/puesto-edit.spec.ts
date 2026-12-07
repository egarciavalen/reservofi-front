import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuestoEdit } from './puesto-edit';

describe('PuestoEdit', () => {
  let component: PuestoEdit;
  let fixture: ComponentFixture<PuestoEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PuestoEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(PuestoEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
