import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuestoList } from './puesto-list';
import { PuestoService } from '../../services/puesto-service';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { NavigationBehaviorOptions, Router, UrlTree } from '@angular/router';
import { Mock } from 'vitest';
import { spyOn } from '@vitest/spy';

describe('PuestoList', () => {
  let component: PuestoList;
  let fixture: ComponentFixture<PuestoList>;
  let puestoService : PuestoService;
  let router: Router;
  let routerSpy: Mock<(url: string | UrlTree, extras?: NavigationBehaviorOptions) => Promise<boolean>>;


  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [PuestoList],
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue

    const puestoResponseMock1: PuestoConsultaDTO =  new PuestoConsultaDTO('1', '1', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);
    const puestoResponseMock2: PuestoConsultaDTO =  new PuestoConsultaDTO('2', '2', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);
    const puestoResponseMockList: PuestoConsultaDTO[] = [puestoResponseMock1, puestoResponseMock2];

    puestoService = TestBed.inject(PuestoService);
    vi.spyOn(puestoService, 'findAll').mockReturnValue(of(puestoResponseMockList));

    // Se inyecta el router para poder mockear la llamada de salida
    router = TestBed.inject(Router);
    routerSpy = spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    fixture = TestBed.createComponent(PuestoList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('PuestoList creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Recuperación del listado de puestos del administrador', () => {

    //Arrange (realizado en el beforeEach)

    // Act
    const puestoList: PuestoConsultaDTO[] = component.puestoConsultaDTOList();

    // Assert
    expect(puestoService.findAll).toHaveBeenCalled();
    expect(puestoList.length).toBe(2);

    // Lista de elementos
    // Primer puesto
    expect(puestoList[0].id).toBe('1');
    expect(puestoList[0].idSala).toBe('1');
    expect(puestoList[0].nombre).toBe('puesto');
    expect(puestoList[0].coordenadaX).toBe(1.11);
    expect(puestoList[0].coordenadaY).toBe(1.11);
    expect(puestoList[0].ancho).toBe(1);
    expect(puestoList[0].alto).toBe(1);
    expect(puestoList[0].nombreSala).toBe('sala');
    expect(puestoList[0].rutaImagen).toBe(environment.url + '/imagen');
    expect(puestoList[0].reservaConsultaDTOList).toEqual([]);
    // Segundo puesto
    expect(puestoList[1].id).toBe('2');
    expect(puestoList[1].idSala).toBe('2');
    expect(puestoList[1].nombre).toBe('puesto');
    expect(puestoList[1].coordenadaX).toBe(1.11);
    expect(puestoList[1].coordenadaY).toBe(1.11);
    expect(puestoList[1].ancho).toBe(1);
    expect(puestoList[1].alto).toBe(1);
    expect(puestoList[1].nombreSala).toBe('sala');
    expect(puestoList[1].rutaImagen).toBe(environment.url + '/imagen');
    expect(puestoList[1].reservaConsultaDTOList).toEqual([]);
  });

  it('Se pulsa en el botón de edición de un puesto', () => {

    //Arrange
    const buttonEdicion = fixture.nativeElement.querySelector('.listado__boton--editar') as HTMLButtonElement;
    
    // Act
    buttonEdicion.click();

    // Assert
    expect(buttonEdicion).not.toBeNull();
    expect(routerSpy).toHaveBeenCalled();
  });

  it('No se recuperan elementos a mostrar en los puestos, se visualiza el mensaje correspondiente', () => {

    //Arrange 
    component.puestoVistaDTOList.set([]);
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('h2.listado__title') as HTMLTitleElement;
    const subtitle = fixture.nativeElement.querySelector('p.listado__subtitle') as HTMLParagraphElement;

    // Act (no hace falta hacer nada)

    // Assert
    expect(title.textContent).toBe('No se han encontrado puestos');
    expect(subtitle.textContent).toBe('Por favor, revise la existencia de puestos en el sistema o los filtros incluidos.');
  });

  it('Se modifican los filtros en la vista', () => {

    //Arrange 
    const selectorSala = fixture.nativeElement.querySelector('input[aria-label="Búsqueda por sala"') as HTMLInputElement;
    const selectorPuesto = fixture.nativeElement.querySelector('input[aria-label="Búsqueda por puesto"') as HTMLInputElement;

    // Act
    selectorSala.value ='Sala no existe';
    selectorSala.dispatchEvent(new Event('input'));
	    
    selectorPuesto.value = 'Puesto no existe';
    selectorPuesto.dispatchEvent(new Event('input'));
	
    // Assert
    expect(selectorSala).not.toBeNull();
    expect(selectorPuesto).not.toBeNull();
    expect(component.puestoVistaDTOList()).toHaveLength(0); // Se comprueba que ya NO queden puestos
  });
});
