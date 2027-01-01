import { Component, inject, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import {MatInputModule} from '@angular/material/input';
import {MatTimepickerModule} from '@angular/material/timepicker';
@Component({
  selector: 'app-input-date-time',
  imports: [ReactiveFormsModule, MatInputModule, MatTimepickerModule],
  templateUrl: './input-date-time.html',
  styleUrl: './input-date-time.scss',
})
export class InputDateTime implements OnInit {

  private readonly _adapter = inject<DateAdapter<unknown, unknown>>(DateAdapter);

  ngOnInit(): void {
    // Necesario para que se vea la hora en formato local español
    this._adapter.setLocale('es-ES');
  }

  // Inputs
  @Input() label!: String;
  @Input() control!: FormControl;
  @Input() placeholder?: string;
  @Input() errorMessage?: string;

  get errorMessageToShow(): string | null {

    if (this.control.hasError('required')) {
      return this.label + ' es obligatorio';
    }

    return null;
  }
}
