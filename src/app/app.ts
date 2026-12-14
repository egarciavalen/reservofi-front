import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SidenavList } from './shared/components/sidenav-list/sidenav-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, MatSidenavModule, SidenavList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('reservofi-front');
}
