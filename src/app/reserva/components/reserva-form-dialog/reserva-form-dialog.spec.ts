import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ReservaFormDialog } from './reserva-form-dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

describe('ReservaFormDialog', () => {
  let component: ReservaFormDialog;
  let fixture: ComponentFixture<ReservaFormDialog>;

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
      imports: [ReservaFormDialog],
      providers: [
        provideMockStore({ initialState }),
        { provide: MAT_DIALOG_DATA, useValue: {} },     
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
