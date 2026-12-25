import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputEmail } from './input-email';
import { FormControl } from '@angular/forms';

describe('InputEmail', () => {
  let component: InputEmail;
  let fixture: ComponentFixture<InputEmail>;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [InputEmail],
    }).compileComponents();

    fixture = TestBed.createComponent(InputEmail);
    component = fixture.componentInstance;
    // Valor por defecto para que no de problemas al crear el componente
    fixture.componentRef.setInput('control', new FormControl(''));
    await fixture.whenStable();
  });

  it('InputEmail creado correctamente', () => {
    expect(component).toBeTruthy();
  });
});
