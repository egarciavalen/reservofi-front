import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', token: '', isAdmin: true},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Home creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Home dispone de un título en la vista', () => {

    //Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const h1Element = compiled.querySelector('h1') as HTMLHeadingElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(h1Element.textContent).toBe('Home');
  });

  it('Home dispone de un gráfico en la vista', () => {

    //Arrange
    // initialState con admin a TRUE
    const compiled: HTMLElement = fixture.nativeElement;
    const canvasElement = compiled.querySelector('canvas') as HTMLCanvasElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(canvasElement).not.toBeNull;
  });

});
