import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservaList } from './reserva-list';
import { provideMockStore } from '@ngrx/store/testing';

describe('ReservaList', () => {
  let component: ReservaList;
  let fixture: ComponentFixture<ReservaList>;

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
      imports: [ReservaList],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
