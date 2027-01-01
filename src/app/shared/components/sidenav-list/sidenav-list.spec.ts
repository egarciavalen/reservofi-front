import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { SidenavList } from './sidenav-list';
import { NavigationBehaviorOptions, provideRouter, Router, UrlTree } from '@angular/router';
import { Mock } from 'vitest';
import { spyOn } from '@vitest/spy';

describe('SidenavList', () => {
  let component: SidenavList;
  let fixture: ComponentFixture<SidenavList>;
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
      imports: [SidenavList],
      providers: [
        provideMockStore({ initialState }),
        provideRouter([])
      ],
    }).compileComponents();

    // Se recupera el store para poder cambiar el estado
    storeMock = TestBed.inject(MockStore);
    // Se inyecta el router para poder mockear la llamada de salida

    router = TestBed.inject(Router);
    routerSpy = spyOn(router, 'navigateByUrl').mockResolvedValue(true);

  });

  it('SidenavList creado correctamente', async () => {
    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

 it('SidenavList muestra las opciones de usuario no autenticados', async () => {
    
    //Arrange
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
    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const spanList = compiled.querySelectorAll('.sidenav__link--span') as NodeListOf<HTMLSpanElement>;
    const button = compiled.querySelector('button') as HTMLButtonElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(spanList.length).toBe(3);
    // botonesList[0] sería el menu
    expect(spanList[0].textContent).toContain('Inicio');
    expect(spanList[1].textContent).toContain('Iniciar sesión');
    expect(spanList[2].textContent).toContain('Registro');
  
    expect(button).toBe(null); // Si todavía NO estás autenticado, no debería salir el botón

  });

  it('SidenavList muestra las opciones de usuario autenticados no administradores', async () => {
    
    //Arrange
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
    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const spanList = compiled.querySelectorAll('.sidenav__link--span') as NodeListOf<HTMLSpanElement>;
    const button = compiled.querySelector('button') as HTMLButtonElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(spanList.length).toBe(4);

    expect(spanList[0].textContent).toContain('Inicio');
    expect(spanList[1].textContent).toContain('Mapa');
    expect(spanList[2].textContent).toContain('Reservas');
    expect(spanList[3].textContent).toContain('Perfil');

    expect(button).not.toBe(null);
    expect(button.textContent).toContain('Cerrar sesión');

  });

  it('SidenavList muestra las opciones de usuario autenticados administradores', async () => {
    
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
    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const spanList = compiled.querySelectorAll('.sidenav__link--span') as NodeListOf<HTMLSpanElement>;
    const button = compiled.querySelector('button') as HTMLButtonElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(spanList.length).toBe(7);
    expect(spanList[0].textContent).toContain('Inicio');
    expect(spanList[1].textContent).toContain('Mapa');
    expect(spanList[2].textContent).toContain('Reservas');
    expect(spanList[3].textContent).toContain('Puestos');
    expect(spanList[4].textContent).toContain('Salas');
    expect(spanList[5].textContent).toContain('Usuarios');
    expect(spanList[6].textContent).toContain('Perfil');

    expect(button).not.toBe(null);
    expect(button.textContent).toContain('Cerrar sesión');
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
    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const linkList = compiled.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;
    const button = compiled.querySelector('button') as HTMLButtonElement;

    // Act
    // Se pulsa en todos los enlaces
    linkList[0].click();
    linkList[1].click();
    linkList[2].click();
    linkList[3].click();
    linkList[4].click();
    linkList[5].click();
    linkList[6].click();

    // Se pulsa en el botón de salida
    button.click();

    // Assert
    expect(linkList[0].getAttribute('href')).toBe('/home');
    expect(linkList[1].getAttribute('href')).toBe('/mapa');
    expect(linkList[2].getAttribute('href')).toBe('/reserva');
    expect(linkList[3].getAttribute('href')).toBe('/puesto');
    expect(linkList[4].getAttribute('href')).toBe('/sala');
    expect(linkList[5].getAttribute('href')).toBe('/usuario')

    // Assert
    expect(component.administrador()).toBe(false);
    expect(component.autenticado()).toBe(false);
  });

  it('Usuario no logueado hace click en todas las opciones', async () => {
    
    //Arrange (separado para indicar estado inicial)
    const initialState = 
    { loginApp: {
      request: {correoCorporativo: null, contrasenia: null},
      response: {idUsuario: null, token: null, isAdmin: false},
      loading: false,
      loaded: false,
      error: null
      }
    }
    storeMock.setState(initialState);
    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const compiled: HTMLElement = fixture.nativeElement;
    const linkList = compiled.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;

    // Act
    // Se pulsan los enlaces
    linkList[0].click();
    linkList[1].click();
    linkList[2].click();

    // Assert
    expect(linkList[0].getAttribute('href')).toBe('/home');
    expect(linkList[1].getAttribute('href')).toBe('/login');
    expect(linkList[2].getAttribute('href')).toBe('/register');
    expect(component.administrador()).toBe(false);
    expect(component.autenticado()).toBe(false);
  });

});
