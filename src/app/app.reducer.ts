import { ActionReducerMap } from "@ngrx/store";

import * as reducers from './auth/state/reducers';


export interface AppState {
  loginApp: reducers.LoginState;
}

export const appReducers: ActionReducerMap<AppState> = {
  loginApp: reducers.loginReducer
};