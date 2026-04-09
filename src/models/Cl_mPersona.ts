export default class Cl_mPersona {
  private _nombre: string = "";
  private _cedula: number = 0;
  constructor({ nombre, cedula }: { nombre: string; cedula: number }) {
    this.nombre = nombre;
    this.cedula = cedula;
  }
  get nombre(): string {
    return this._nombre;
  }
  set nombre(n: string) {
    this._nombre = n;
  }
  get cedula(): number {
    return this._cedula;
  }
  set cedula(c: number) {
    this._cedula = c;
  }
}
