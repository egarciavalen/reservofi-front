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
    const pMensajeAvisoList = compiled.querySelectorAll('.mapa__advertencia--parrafo') as NodeListOf<HTMLParagraphElement>;

    // Assert
    expect(buttonModoEdicion).not.toBeNull();
    expect(pMensajeAvisoList[1].textContent).toBe('Modo edición activado');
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
    const pMensajeAvisoList = compiled.querySelectorAll('.mapa__advertencia--parrafo') as NodeListOf<HTMLParagraphElement>;

    // Assert
    expect(buttonModoEdicion).not.toBeNull();
    expect(pMensajeAvisoList[1].textContent).toBe('Modo edición activado - sala');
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

  // Idealmente haciendo click() sobre el contenedor se lanzarían los eventos a la vez
  // Como click() no me funciona, la alternativa es lanzar eventos del ratón y probarlos por separado

  it('Con el modo edición activado se lanza un evento mousedown para simular que el usuario está creando un puesto', () => {
    
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonModoEdicion = compiled.querySelector('button[aria-label="Modo edición"]') as HTMLButtonElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonModoEdicion.click();
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El contenedor no sale hasta que se pulse en una sala
    const contenedorMapa = compiled.querySelector('.mapa__contenedor--imagen') as HTMLDivElement;
    expect(component.ratonPulsado).toBe(false); // En este punto el raton NO debería estar pulsado

    // Caso 2: tras el evento mousedown, se lanza un evento mousemove
    contenedorMapa.dispatchEvent(new MouseEvent('mousedown'));

    // Assert
    expect(buttonSalaList[0]).not.toBeNull();
    expect(component.ratonPulsado).toBe(true); // Ahora el ratón SI debería estar pulsado
  });

  it('Con el modo edición activado se lanza un evento mousemove para simular que el usuario está creando un puesto', () => {
    
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonModoEdicion = compiled.querySelector('button[aria-label="Modo edición"]') as HTMLButtonElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonModoEdicion.click();
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El contenedor no sale hasta que se pulse en una sala
    const contenedorMapa = compiled.querySelector('.mapa__contenedor--imagen') as HTMLDivElement;
    expect(component.ratonMovimiento).toBe(false); // En este punto el raton NO debería estar moviéndose

    // Caso 2: se lanza un evento mousedown seguido de un evento mousemove
    contenedorMapa.dispatchEvent(new MouseEvent('mousedown'));
    contenedorMapa.dispatchEvent(new MouseEvent('mousemove'));

    // Assert
    expect(buttonSalaList[0]).not.toBeNull();
    expect(component.ratonMovimiento).toBe(true); // Ahora el ratón SI debería estar moviéndose
  });


  it('Con el modo edición activado se lanza un evento mouseup para simular que el usuario está creando un puesto', () => {
    
    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const buttonModoEdicion = compiled.querySelector('button[aria-label="Modo edición"]') as HTMLButtonElement;
    const buttonSalaList = compiled.querySelectorAll('button[aria-label="Alternar entre salas"]') as NodeListOf<HTMLButtonElement>;

    // Act
    buttonModoEdicion.click();
    buttonSalaList[0].click();
    fixture.detectChanges();

    // El contenedor no sale hasta que se pulse en una sala
    const contenedorMapa = compiled.querySelector('.mapa__contenedor--imagen') as HTMLDivElement;

    // Caso 3: se lanza un evento mouseup tras un evento mousedown y mousemove
    contenedorMapa.dispatchEvent(new MouseEvent('mousedown'));
    contenedorMapa.dispatchEvent(new MouseEvent('mousemove'));
    // El ratón debería estar pulsado y en movimiento
    expect(component.ratonPulsado).toBe(true);
    expect(component.ratonMovimiento).toBe(true); 
    // Se levanta el ratón
    contenedorMapa.dispatchEvent(new MouseEvent('mouseup'));

    // Assert
    expect(buttonSalaList[0]).not.toBeNull();
    //El ratón no debería estar pulsado NI en movimiento
    expect(component.ratonPulsado).toBe(false);
    expect(component.ratonMovimiento).toBe(false); 
    expect(matDialogMock.open).toHaveBeenCalled(); // Se espera una llamada al dialog

  });
});
