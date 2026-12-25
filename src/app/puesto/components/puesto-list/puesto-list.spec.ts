import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuestoList } from './puesto-list';
import { PuestoService } from '../../services/puesto-service';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';

describe('PuestoList', () => {
  let component: PuestoList;
  let fixture: ComponentFixture<PuestoList>;
  let puestoService : PuestoService;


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


});
