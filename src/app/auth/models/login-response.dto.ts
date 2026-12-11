export class LoginResponseDTO {

  constructor(
    public idUsuario: string,
    public token: string,
    public isAdmin: boolean
  ) {}

}
