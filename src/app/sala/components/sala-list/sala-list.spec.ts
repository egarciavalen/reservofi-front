import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalaList } from './sala-list';
import { SalaService } from '../../services/sala-service';
import { SalaConsultaDTO } from '../../models/sala-consulta.dto';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { NavigationBehaviorOptions, Router, UrlTree } from '@angular/router';
import { Mock } from 'vitest';
import { spyOn } from '@vitest/spy';

describe('SalaList', () => {
  let component: SalaList;
  let fixture: ComponentFixture<SalaList>;
  let salaService: SalaService;
  let router: Router;
  let routerSpy: Mock<(url: string | UrlTree, extras?: NavigationBehaviorOptions) => Promise<boolean>>;

  beforeEach(async () => {
    
    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [SalaList],
    }).compileComponents();


    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue

    const salaResponseMock1: SalaConsultaDTO =  new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre');
    const salaResponseMock2: SalaConsultaDTO =  new SalaConsultaDTO('2', 'sala2', '/imagen', 'imagenNombre');
    const salaResponseMockList: SalaConsultaDTO[] = [salaResponseMock1, salaResponseMock2];

    salaService = TestBed.inject(SalaService);
    vi.spyOn(salaService, 'findAll').mockReturnValue(of(salaResponseMockList));

    // Se inyecta el router para poder mockear la llamada de salida
    router = TestBed.inject(Router);
    routerSpy = spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    fixture = TestBed.createComponent(SalaList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('SalaList creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Recuperación del listado de salas del administrador', () => {

    //Arrange (realizado en el beforeEach)

    // Act
    const salasList: SalaConsultaDTO[] = component.salaConsultaDTOList();

    // Assert
    expect(salaService.findAll).toHaveBeenCalled();
    expect(salasList.length).toBe(2);
    // Primera sala
    expect(salasList[0].id).toBe('1');
    expect(salasList[0].nombre).toBe('sala');
    expect(salasList[0].rutaImagen).toBe(environment.url + '/imagen');
    expect(salasList[0].nombreImagen).toBe('imagenNombre');
    // Segunda sala
    expect(salasList[1].id).toBe('2');
    expect(salasList[1].nombre).toBe('sala2');
    expect(salasList[1].rutaImagen).toBe(environment.url + '/imagen');
    expect(salasList[1].nombreImagen).toBe('imagenNombre');
  });

  it('Se pulsa en el botón de edición de una sala', () => {

    //Arrange
    const buttonEdicion = fixture.nativeElement.querySelector('.listado__boton--editar') as HTMLButtonElement;

    // Act
    buttonEdicion.click();

    // Assert
    expect(buttonEdicion).not.toBeNull();
    expect(routerSpy).toHaveBeenCalled();
  });


  it('Se pulsa en el botón de creación de una sala', () => {

    //Arrange
    const buttonCreacion = fixture.nativeElement.querySelector('.listado__boton--crear') as HTMLButtonElement;

    // Act
    buttonCreacion.click();

    // Assert
    expect(buttonCreacion).not.toBeNull();
    expect(routerSpy).toHaveBeenCalled();
  });

  it('No se recuperan elementos a mostrar en las salas, se visualiza el mensaje correspondiente', () => {

    //Arrange 
    component.salaVistaDTOList.set([]);
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('h2.listado__title') as HTMLTitleElement;
    const subtitle = fixture.nativeElement.querySelector('p.listado__subtitle') as HTMLParagraphElement;

    // Act (no hace falta hacer nada)

    // Assert
    expect(title.textContent).toBe('No se han encontrado salas');
    expect(subtitle.textContent).toBe('Por favor, revise la existencia de salas en el sistema o los filtros incluidos.');
  });


  it('Se modifican los filtros en la vista', () => {

    //Arrange 
    const selectorSala = fixture.nativeElement.querySelector('input[aria-label="Búsqueda por sala"') as HTMLInputElement;

    // Act
    selectorSala.value ='Sala no existe';
    selectorSala.dispatchEvent(new Event('input'));
	    
    // Assert
    expect(selectorSala).not.toBeNull();
    expect(component.salaVistaDTOList()).toHaveLength(0); // Se comprueba que ya NO queden salas
  });

});
