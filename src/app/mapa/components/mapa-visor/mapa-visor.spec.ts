import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { MapaVisor } from './mapa-visor';
import { SalaService } from '../../../sala/services/sala-service';
import { PuestoService } from '../../../puesto/services/puesto-service';
import { SalaConsultaDTO } from '../../../sala/models/sala-consulta.dto';
import { of } from 'rxjs';
import { PuestoConsultaDTO } from '../../../puesto/models/puesto-consulta.dto';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { provideNativeDateAdapter } from '@angular/material/core';

describe('MapaVisor', () => {
  let component: MapaVisor;
  let fixture: ComponentFixture<MapaVisor>;
  let salaService : SalaService;
  let puestoService : PuestoService;
  // Definición de un mock para revisar si se está llamando al open()
  let matDialogMock = { open : vi.fn(), close: vi.fn(), afterClosed: vi.fn()};


  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', token: '', isAdmin: true}, // Administrador por defecto para verificar todos los elementos
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {

    // Si no uso overrideProvider no me cambia el MatDialog por el mock
    await TestBed.configureTestingModule({
      imports: [MapaVisor],
      providers: [
        provideMockStore({ initialState })
      ],
    }).overrideProvider(MatDialog, { useValue: matDialogMock }).compileComponents();

    const salaResponseMock1: SalaConsultaDTO =  new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre');
    const salaResponseMock2: SalaConsultaDTO =  new SalaConsultaDTO('2', 'sala2', '/imagen2', 'imagenNombre');
    const salaResponseMockList: SalaConsultaDTO[] = [salaResponseMock1, salaResponseMock2];

    salaService = TestBed.inject(SalaService);
    vi.spyOn(salaService, 'findAll').mockReturnValue(of(salaResponseMockList));
    
    const puestoResponseMock1: PuestoConsultaDTO =  new PuestoConsultaDTO('1', '1', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);
    const puestoResponseMockList: PuestoConsultaDTO[] = [puestoResponseMock1 ];

    puestoService = TestBed.inject(PuestoService);
    vi.spyOn(puestoService, 'findAll').mockReturnValue(of(puestoResponseMockList));

    // Mockear la llamada al diálogo
    matDialogMock.open.mockReturnValue({ afterClosed: () => of()})

    fixture = TestBed.createComponent(MapaVisor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('MapaVisor creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Se pulsa el modo edición, se comprueba que salga el mensaje de aviso sin seleccionar una sala', () => {
    
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonModoEdicion = compiled.querySelector('button[aria-label="Modo edición"]') as HTMLButtonElement;

    // Act
    buttonModoEdicion.click();
    fixture.detectChanges();

    // El mensaje de aviso no sale hasta que se pulsa en el botón
    const pMensajeAviso = compiled.querySelector('.mapa__advertencia--parrafo') as HTMLParagraphElement;

    // Assert
    expect(buttonModoEdicion).not.toBeNull();
    expect(pMensajeAviso.textContent).toBe('Modo edición activado');
  });

  it('Se pulsa el modo edición, se comprueba que salga el mensaje de aviso seleccionando una sala previamente', () => {
    
    
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonModoEdicion = compiled.querySelector('button[aria-label="Modo edición"]') as HTMLButtonElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonSalaList[0].click();
    buttonModoEdicion.click();
    fixture.detectChanges();

    // El mensaje de aviso no sale hasta que se pulsa en el botón
    const pMensajeAviso = compiled.querySelector('.mapa__advertencia--parrafo') as HTMLParagraphElement;

    // Assert
    expect(buttonModoEdicion).not.toBeNull();
    expect(pMensajeAviso.textContent).toBe('Modo edición activado - sala');
  });

  it('Se pulsa una sala y se comprueba que se visualiza el contenedor de la imagen', async () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El contenedor no sale hasta que se pulse en una sala
    const contenedorMapa = compiled.querySelector('.mapa__contenedor--imagen') as HTMLDivElement;

    // Assert
    expect(contenedorMapa).not.toBeNull();
  });

  it('Se pulsa una sala y en un puesto, se comprueba que se llame al diálogo de reservas', async () => {
 
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El puesto no sale hsta que se pulse en una sala
    const buttonPuesto = compiled.querySelector('button[aria-label="Abrir diálogo de reserva"]') as HTMLButtonElement;
    buttonPuesto.click();

    // Assert
    expect(buttonSalaList[0]).not.toBeNull();
    expect(matDialogMock.open).toHaveBeenCalled();
  });

  it('Se pulsa una sala y en un puesto, se comprueba que se llame al diálogo de reservas', async () => {
 
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El puesto no sale hsta que se pulse en una sala
    const buttonPuesto = compiled.querySelector('button[aria-label="Abrir diálogo de reserva"]') as HTMLButtonElement;
    buttonPuesto.click();

    // Assert
    expect(buttonSalaList[0]).not.toBeNull();
    expect(matDialogMock.open).toHaveBeenCalled();
  });

  it('Se pulsa una sala y en un puesto dentro del panel por accesibilidad', async () => {
 
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El puesto en el panel
    const subtitle = fixture.nativeElement.querySelector('.mapa__listado .mapa__subtitle--left') as HTMLParagraphElement;
    const buttonPuesto = compiled.querySelector('button[aria-label="Abrir diálogo de reserva panel"]') as HTMLButtonElement;
    buttonPuesto.click();

    // Assert
    expect(buttonSalaList[0]).not.toBeNull();
    expect(subtitle.textContent).toBe('Listado de puestos - sala');
    expect(matDialogMock.open).toHaveBeenCalled();
  });

  it('Se pulsa una sala sin puestos, se comprueba que en el panel por accesibilidad salga el texto correspondiente', async () => {
 
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonSalaList[1].click(); // Sala sin puestos
    fixture.detectChanges();

    // Se busca el subtítulo en el panel
    const subtitle = fixture.nativeElement.querySelector('.mapa__listado .mapa__subtitle') as HTMLParagraphElement;

    // Assert;
    expect(subtitle.textContent).toBe('No se disponen de puestos para reservar en sala2.');

  });

});
