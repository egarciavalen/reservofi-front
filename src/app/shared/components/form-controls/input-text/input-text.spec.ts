import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputText } from './input-text';
import { FormControl } from '@angular/forms';

describe('InputText', () => {
  let component: InputText;
  let fixture: ComponentFixture<InputText>;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [InputText],
    }).compileComponents();

    fixture = TestBed.createComponent(InputText);
    component = fixture.componentInstance;
    // Valor por defecto para que no de problemas al crear el componente
    fixture.componentRef.setInput('control', new FormControl(''));
    await fixture.whenStable();
  });

  it('InputText creado correctamente', () => {
    expect(component).toBeTruthy();
  });
});
