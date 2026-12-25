import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalaList } from './sala-list';
import { SalaService } from '../../services/sala-service';
import { SalaConsultaDTO } from '../../models/sala-consulta.dto';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';

describe('SalaList', () => {
  let component: SalaList;
  let fixture: ComponentFixture<SalaList>;
  let salaService: SalaService;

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


});
