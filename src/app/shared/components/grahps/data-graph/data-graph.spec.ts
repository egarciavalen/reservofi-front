import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataGraph } from './data-graph';
import { SalaService } from '../../../../sala/services/sala-service';
import { PuestoService } from '../../../../puesto/services/puesto-service';
import { ReservaService } from '../../../../reserva/services/reserva-service';
import { of } from 'rxjs';

describe('DataGraph', () => {
  let component: DataGraph;
  let fixture: ComponentFixture<DataGraph>;
  let salaService: SalaService;
  let puestoService: PuestoService;
  let reservaService: ReservaService;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();

    await TestBed.configureTestingModule({
      imports: [DataGraph],
    }).compileComponents();



    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue

    salaService = TestBed.inject(SalaService);
    vi.spyOn(salaService, 'findAll').mockReturnValue(of([]));
  
    puestoService = TestBed.inject(PuestoService);
    vi.spyOn(puestoService, 'findAll').mockReturnValue(of([]));

    reservaService = TestBed.inject(ReservaService);
    vi.spyOn(reservaService, 'findAllReservaVigente').mockReturnValue(of([]));

    fixture = TestBed.createComponent(DataGraph);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('DataGraph creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('DataGraph muestra un gráfico', () => {

    //Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const canvasElement = compiled.querySelector('canvas') as HTMLCanvasElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(canvasElement).not.toBeNull;
  });

});
