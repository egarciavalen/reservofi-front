import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { PuestoForm } from './puesto-form';
import { provideRouter } from '@angular/router';

describe('PuestoForm', () => {
  let component: PuestoForm;
  let fixture: ComponentFixture<PuestoForm>;

  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', idToken: '', isAdmin: false},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PuestoForm],
      providers: [
        provideMockStore({ initialState }),
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PuestoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
