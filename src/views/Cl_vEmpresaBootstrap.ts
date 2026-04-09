import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaBootstrap implements I_vEmpresa {
  private lblnombreMayorAumento: HTMLElement;
  private lbltotalNominaNueva: HTMLElement;
  private btNuevoEmpleado: HTMLButtonElement;
  private vista: HTMLElement;

  constructor() {
    this.vista = document.getElementById("app-bootstrap") as HTMLElement;
    this.btNuevoEmpleado = document.getElementById(
      "body_btNuevoEmpleado",
    ) as HTMLButtonElement;
    this.lblnombreMayorAumento = document.getElementById(
      "body_lblnombreMayorAumento",
    ) as HTMLElement;
    this.lbltotalNominaNueva = document.getElementById(
      "body_lbltotalNominaNueva",
    ) as HTMLElement;
  }
  onNuevoEmpleado(callback: () => void): void {
    this.btNuevoEmpleado.onclick = callback;
  }
  reportar({ nombreMayorAumento, totalNominaNueva }: { nombreMayorAumento: string; totalNominaNueva: number }): void {
    this.lblnombreMayorAumento.innerHTML = `${nombreMayorAumento}`;
    this.lbltotalNominaNueva.innerHTML = `${totalNominaNueva}`;
  }
}
