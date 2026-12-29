import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { Header } from './header';
import { provideRouter } from '@angular/router';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let storeMock: MockStore;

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

    // Limpiar los mocks
    vi.resetAllMocks();

    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([]),
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    // Se recupera el store para poder cambiar el estado
    storeMock = TestBed.inject(MockStore);

  });

  it('Header creado correctamente', async () => {

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

  /**
  it('Header muestra las opciones de usuario no autenticados', async () => {
    
    //Arrange (separado para indicar estado inicial)
    const initialState = 
    { loginApp: {
      request: {correoCorporativo: '', contrasenia: ''},
      response: {idUsuario: '1', token: '', isAdmin: false},
      loading: false,
      loaded: false,
      error: null
      }
    }
    storeMock.setState(initialState);
    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const botonesList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(botonesList.length).toBe(4);
    // botonesList[0] sería el menu
    expect(botonesList[1].textContent).toContain('Inicio');
    expect(botonesList[2].textContent).toContain('Iniciar sesión');
    expect(botonesList[3].textContent).toContain('Registro');
  });

  it('Header muestra las opciones de usuario autenticados no administradores', async () => {
    
    //Arrange (separado para indicar estado inicial)
    const initialState = 
    { loginApp: {
      request: {correoCorporativo: 'empleado@gmail.com', contrasenia: 'empleado'},
      response: {idUsuario: '1', token: 'token', isAdmin: false},
      loading: false,
      loaded: false,
      error: null
      }
    }
    storeMock.setState(initialState);
    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const botonesList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(botonesList.length).toBe(6);
    // botonesList[0] sería el menu
    expect(botonesList[1].textContent).toContain('Inicio');
    expect(botonesList[2].textContent).toContain('Mapa');
    expect(botonesList[3].textContent).toContain('Reservas');
    expect(botonesList[4].textContent).toContain('Perfil');
    expect(botonesList[5].textContent).toContain('Cerrar sesión');
  });

  it('Header muestra las opciones de usuario autenticados administradores', async () => {
    
    //Arrange (separado para indicar estado inicial)
    const initialState = 
    { loginApp: {
      request: {correoCorporativo: 'empleado@gmail.com', contrasenia: 'empleado'},
      response: {idUsuario: '1', token: 'token', isAdmin: true},
      loading: false,
      loaded: false,
      error: null
      }
    }
    storeMock.setState(initialState);
    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const botonesList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(botonesList.length).toBe(9);
    // botonesList[0] sería el menu
    expect(botonesList[1].textContent).toContain('Inicio');
    expect(botonesList[2].textContent).toContain('Mapa');
    expect(botonesList[3].textContent).toContain('Reservas');
    expect(botonesList[4].textContent).toContain('Puestos');
    expect(botonesList[5].textContent).toContain('Salas');
    expect(botonesList[6].textContent).toContain('Usuarios');
    expect(botonesList[7].textContent).toContain('Perfil');
    expect(botonesList[8].textContent).toContain('Cerrar sesión');
  });

  **/
});
