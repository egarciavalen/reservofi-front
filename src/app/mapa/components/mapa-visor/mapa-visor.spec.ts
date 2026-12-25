import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { MapaVisor } from './mapa-visor';

describe('MapaVisor', () => {
  let component: MapaVisor;
  let fixture: ComponentFixture<MapaVisor>;

  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', token: '', isAdmin: false},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapaVisor],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MapaVisor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('MapaVisor creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  // TODO: pendiente
  
});
