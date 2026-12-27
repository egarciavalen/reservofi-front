import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ReservaService } from '../../../../reserva/services/reserva-service';
import { PuestoService } from '../../../../puesto/services/puesto-service';
import { SalaService } from '../../../../sala/services/sala-service';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { HttpErrorResponse } from '@angular/common/http';
import { SharedDialogs } from '../../../service/shared-dialogs';

@Component({
  selector: 'app-data-graph',
  imports: [BaseChartDirective],
  templateUrl: './data-graph.html',
  styleUrl: './data-graph.scss',
})
export class DataGraph {

  // Inyección de servicios
  private readonly salaService = inject(SalaService);
  private readonly puestoService = inject(PuestoService);
  private readonly reservaService = inject(ReservaService);
  private readonly sharedDialogs = inject(SharedDialogs);

  salasCargadas: WritableSignal<boolean> = signal(false);
  puestosCargados: WritableSignal<boolean> = signal(false);
  reservasCargadas: WritableSignal<boolean> = signal(false);

  // Propiedades del gráfico
  type!: ChartType;
  chartData!: ChartData;
  chartOptions!: ChartOptions;

  // Información a mostrar
  numeroSalas: number = 0;
  numeroPuestos: number = 0;
  numeroReservas: number = 0;

  // Para indicarle a defer si la información ha sido procesada
  graficoActualizado:WritableSignal<boolean> = signal(false);

  ngOnInit() {


    // OBSERVABLE
    this.salaService.findAll().subscribe({
      next: (salas) => {
        this.numeroSalas = salas.length;    
        this.salasCargadas.set(true);
        this.revisarActivacionGrafico();  
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );

    // OBSERVABLE
    this.puestoService.findAll().subscribe({
      next: (puestos) => {
        this.numeroPuestos = puestos.length;   
        this.puestosCargados.set(true);
        this.revisarActivacionGrafico();  
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );

    // OBSERVABLE
    this.reservaService.findAllReservaVigente().subscribe({
      next: (reservas) => {
        this.numeroReservas = reservas.length;    
        this.reservasCargadas.set(true);
        this.revisarActivacionGrafico();
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }

  private revisarActivacionGrafico() {
    if(this.salasCargadas() && this.puestosCargados() && this.reservasCargadas()) {
      this.setChartProperties();
      // Se muestra el gráfico
      this.graficoActualizado.set(true); 
    }
  }

  private setChartProperties(): void {

    // Tipo de gráfico
    this.type = 'bar';

    // Datos del gráfico
    this.chartData = {
      labels: ['Elementos'],
      datasets: [
        {
          label: 'Salas',
          data: [this.numeroSalas],
          backgroundColor: ['#00ff40'],
        },
        {
          label: 'Puestos',
          data: [this.numeroPuestos],
          backgroundColor: ['#1900ff'],
        },
        {
          label: 'Reservas',
          data: [this.numeroReservas],
          backgroundColor: ['#ff0000'],
        },
      ],
    };

    // Opciones adicionales
    this.chartOptions = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Elementos del sistema',
        },
      },
    };
  }

}
