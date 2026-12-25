import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import { InputDate } from './input-date';
import { FormControl } from '@angular/forms';

describe('InputDate', () => {
  let component: InputDate;
  let fixture: ComponentFixture<InputDate>;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [InputDate],
      providers: [provideNativeDateAdapter()],
    }).compileComponents();

    fixture = TestBed.createComponent(InputDate);
    component = fixture.componentInstance;
    // Valor por defecto para que no de problemas al crear el componente
    fixture.componentRef.setInput('control', new FormControl(''));
    await fixture.whenStable();
  });

  it('InputDate creado correctamente', () => {
    expect(component).toBeTruthy();
  });
});
