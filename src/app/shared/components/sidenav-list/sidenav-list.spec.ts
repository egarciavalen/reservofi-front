import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { SidenavList } from './sidenav-list';
import { provideRouter } from '@angular/router';

describe('SidenavList', () => {
  let component: SidenavList;
  let fixture: ComponentFixture<SidenavList>;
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
      imports: [SidenavList],
      providers: [
        provideMockStore({ initialState }),
        provideRouter([])
      ],
    }).compileComponents();

    // Se recupera el store para poder cambiar el estado
    storeMock = TestBed.inject(MockStore);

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

    // Act (no requiere hacer nada)

    // Assert
    expect(spanList.length).toBe(3);
    // botonesList[0] sería el menu
    expect(spanList[0].textContent).toContain('Inicio');
    expect(spanList[1].textContent).toContain('Iniciar sesión');
    expect(spanList[2].textContent).toContain('Registro');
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

    // Act (no requiere hacer nada)

    // Assert
    expect(spanList.length).toBe(5);

    expect(spanList[0].textContent).toContain('Inicio');
    expect(spanList[1].textContent).toContain('Mapa');
    expect(spanList[2].textContent).toContain('Reservas');
    expect(spanList[3].textContent).toContain('Perfil');
    expect(spanList[4].textContent).toContain('Cerrar sesión');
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

    // Act (no requiere hacer nada)

    // Assert
    expect(spanList.length).toBe(8);
    expect(spanList[0].textContent).toContain('Inicio');
    expect(spanList[1].textContent).toContain('Mapa');
    expect(spanList[2].textContent).toContain('Reservas');
    expect(spanList[3].textContent).toContain('Puestos');
    expect(spanList[4].textContent).toContain('Salas');
    expect(spanList[5].textContent).toContain('Usuarios');
    expect(spanList[6].textContent).toContain('Perfil');
    expect(spanList[7].textContent).toContain('Cerrar sesión');
  });
});
