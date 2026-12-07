import { UsuarioRolDTO } from "./usuario-rol.dto";

export class UsuarioGuardadoDTO {

  constructor(
    public nombre: string,
    public primerApellido: string,
    public segundoApellido: string,
    public contrasenia: string,
    public correoCorporativo: string,
    public activo: boolean,
    public roles: UsuarioRolDTO[],
  ) {}

}
