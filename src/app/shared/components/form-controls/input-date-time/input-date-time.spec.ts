import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import { InputDateTime } from './input-date-time';
import { FormControl } from '@angular/forms';

describe('InputDateTime', () => {
  let component: InputDateTime;
  let fixture: ComponentFixture<InputDateTime>;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [InputDateTime],
      providers: [provideNativeDateAdapter()],
    }).compileComponents();

    fixture = TestBed.createComponent(InputDateTime);
    component = fixture.componentInstance;
    // Valor por defecto para que no de problemas al crear el componente
    fixture.componentRef.setInput('control', new FormControl(''));
    await fixture.whenStable();
  });

  it('InputDateTime creado correctamente', () => {
    expect(component).toBeTruthy();
  });
});
