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

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
