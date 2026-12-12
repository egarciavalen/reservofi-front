import { Routes } from '@angular/router';
import { Login } from './auth/components/login/login';
import { Register } from './auth/components/register/register';
import { Home } from './home/components/home';
import { MapaVisor } from './mapa/components/mapa-visor/mapa-visor';
import { PuestoFormDialog } from './puesto/components/puesto-form-dialog/puesto-form-dialog';
import { PuestoForm } from './puesto/components/puesto-form/puesto-form';
import { PuestoList } from './puesto/components/puesto-list/puesto-list';
import { ReservaForm } from './reserva/components/reserva-form/reserva-form';
import { ReservaList } from './reserva/components/reserva-list/reserva-list';
import { SalaForm } from './sala/components/sala-form/sala-form';
import { SalaList } from './sala/components/sala-list/sala-list';
import { adminGuard } from './shared/guards/admin-guard';
import { authGuard } from './shared/guards/auth-guard';
import { Profile } from './usuario/components/profile/profile';
import { UsuarioList } from './usuario/components/usuario-list/usuario-list';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'sala/form',
    component: SalaForm,
    canActivate: [adminGuard],
  },
  {
    path: 'sala/form/:id',
    component: SalaForm,
    canActivate: [adminGuard],
  },
  {
    path: 'sala/list',
    component: SalaList,
    canActivate: [adminGuard],
  },
  {
    path: 'mapa',
    component: MapaVisor,
    canActivate: [authGuard],
  },
  {
    path: 'puesto/form',
    component: PuestoFormDialog,
    canActivate: [adminGuard],
  },
  {
    path: 'puesto/form/:id',
    component: PuestoForm,
    canActivate: [adminGuard],
  },
  {
    path: 'puesto/list',
    component: PuestoList,
    canActivate: [adminGuard],
  },
  {
    path: 'reserva/form',
    component: ReservaForm,
    canActivate: [authGuard],
  },
  {
    path: 'reserva/form/:id',
    component: ReservaForm,
    canActivate: [authGuard],
  },
  {
    path: 'reserva/list',
    component: ReservaList,
    canActivate: [authGuard],
  },
  {
    path: 'usuario/profile',
    component: Profile,
    canActivate: [authGuard],
  },
  {
    path: 'usuario/list',
    component: UsuarioList,
    canActivate: [adminGuard],
  },
];
