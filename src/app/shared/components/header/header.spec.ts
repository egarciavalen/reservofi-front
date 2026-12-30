import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { Header } from './header';
import { NavigationBehaviorOptions, provideRouter, Router, UrlTree } from '@angular/router';
import { Mock } from 'vitest';
import { spyOn } from '@vitest/spy';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let storeMock: MockStore;
  let router: Router;
  let routerSpy: Mock<(url: string | UrlTree, extras?: NavigationBehaviorOptions) => Promise<boolean>>;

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

    // Se inyecta el router para poder mockear la llamada de salida
    router = TestBed.inject(Router);
    routerSpy = spyOn(router, 'navigateByUrl').mockResolvedValue(true);
  });

  it('Header creado correctamente', async () => {

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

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
    const linkList = compiled.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(linkList.length).toBe(3);
    // linkList[0] sería el menu
    expect(linkList[0].textContent).toContain('Inicio');
    expect(linkList[1].textContent).toContain('Iniciar sesión');
    expect(linkList[2].textContent).toContain('Registro');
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
    const linkList = compiled.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;
    const buttonList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(linkList.length).toBe(4);
    expect(buttonList.length).toBe(2);

    expect(linkList[0].textContent).toContain('Inicio');
    expect(linkList[1].textContent).toContain('Mapa');
    expect(linkList[2].textContent).toContain('Reservas');
    expect(linkList[3].textContent).toContain('Perfil');

    // buttonList[0] sería el menú lateral
    expect(buttonList[1].textContent).toContain('Cerrar sesión');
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
    const linkList = compiled.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;
    const buttonList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act (no requiere hacer nada)

    // Assert
    expect(linkList.length).toBe(7);
    expect(buttonList.length).toBe(2);

    expect(linkList[0].textContent).toContain('Inicio');
    expect(linkList[1].textContent).toContain('Mapa');
    expect(linkList[2].textContent).toContain('Reservas');
    expect(linkList[3].textContent).toContain('Puestos');
    expect(linkList[4].textContent).toContain('Salas');
    expect(linkList[5].textContent).toContain('Usuarios');
    expect(linkList[6].textContent).toContain('Perfil');

    // buttonList[0] sería el menú lateral
    expect(buttonList[1].textContent).toContain('Cerrar sesión');
  });


  it('Administrador hace click en el logout', async () => {
    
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
    const buttonList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Act
    // buttonList[1] = logout
    buttonList[1].click();

    // Assert
    expect(component.administrador()).toBe(false);
    expect(component.autenticado()).toBe(false);
    expect(routerSpy).toHaveBeenCalledWith('login');
  });

  it('Usuario autenticado pulsa en la navegación lateral', async () => {
    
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
    const buttonList = compiled.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;

    // Se captura el evento de emisión del sidenav
    const sidenavSpy = vi.spyOn(component.sidenavToggle, 'emit');

    // Act
    // buttonList[0] = menú lateral
    buttonList[0].click();

    // Assert
    expect(sidenavSpy).toHaveBeenCalledTimes(1);

  });

});

