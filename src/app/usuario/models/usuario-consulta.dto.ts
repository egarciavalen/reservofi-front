import { UsuarioRolDTO } from "./usuario-rol.dto";

export class UsuarioConsultaDTO {

  constructor(
    public id: string,
    public nombre: string,
    public primerApellido: string,
    public segundoApellido: string,
    public correoCorporativo: string,
    public activo: boolean,
    public roles: UsuarioRolDTO[],
  ) {}

}
