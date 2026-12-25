import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { SidenavList } from './sidenav-list';
import { provideRouter } from '@angular/router';

describe('SidenavList', () => {
  let component: SidenavList;
  let fixture: ComponentFixture<SidenavList>;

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

    fixture = TestBed.createComponent(SidenavList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
