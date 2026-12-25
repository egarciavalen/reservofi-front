import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputPassword } from './input-password';
import { FormControl } from '@angular/forms';

describe('InputPassword', () => {
  let component: InputPassword;
  let fixture: ComponentFixture<InputPassword>;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [InputPassword],
    }).compileComponents();

    fixture = TestBed.createComponent(InputPassword);
    component = fixture.componentInstance;
    // Valor por defecto para que no de problemas al crear el componente
    fixture.componentRef.setInput('control', new FormControl(''));
    await fixture.whenStable();
  });

  it('InputPassword creado correctamente', () => {
    expect(component).toBeTruthy();
  });
});
