import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { DataGraph } from '../../shared/components/grahps/data-graph/data-graph';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-home',
  imports: [DataGraph],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  
  private readonly store = inject(Store);
  private isAdmin: boolean = false;
 
  administrador: WritableSignal<boolean> = signal(false);

  ngOnInit() {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.isAdmin = loginResponse.response.isAdmin;
      this.administrador.set(this.isAdmin);
    });
  }
  
}
