import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideMockStore } from '@ngrx/store/testing';
import { provideRouter } from '@angular/router';

describe('App', () => {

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
      imports: [App],
      providers: [
        provideRouter([]),
        provideMockStore({ initialState }),
      ],
    }).compileComponents()
  });

  it('App creado correctamente', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('Abrir el sidenav lateral desde app', () => {
    const fixture = TestBed.createComponent(App);
    const component: HTMLElement = fixture.nativeElement;
    const app = fixture.componentInstance;

    // Lista de botones de la cabecera
    const buttonList = component.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Al disparar el primer botón se activa el sidenav y por tanto el evento sidenavToggle desde app
    buttonList[0].click();

    expect(buttonList[0]).not.toBeNull();
    expect(app).toBeTruthy();
  });


});
