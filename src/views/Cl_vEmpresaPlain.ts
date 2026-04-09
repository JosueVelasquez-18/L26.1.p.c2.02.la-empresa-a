import { I_vEmpresa } from "../interfaces/I_vEmpresa";

export default class Cl_vEmpresaPlain implements I_vEmpresa {
  lblnombreMayorAumento: HTMLInputElement;
  lbltotalNominaNueva: HTMLInputElement;
  btNuevoEmpleado: HTMLButtonElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoEmpleado = document.getElementById(
      "body_btNuevoEmpleado",
    ) as HTMLButtonElement;
    this.lblnombreMayorAumento = document.getElementById(
      "body_lblnombreMayorAumento",
    ) as HTMLInputElement;
    this.lbltotalNominaNueva = document.getElementById(
      "body_lbltotalNominaNueva",
    ) as HTMLInputElement;
  }

  onNuevoEmpleado(callback: () => void): void {
    this.btNuevoEmpleado.onclick = callback;
  }

  reportar({ nombreMayorAumento, totalNominaNueva }: { nombreMayorAumento: string; totalNominaNueva: number }): void {
    this.lblnombreMayorAumento.innerHTML = `${nombreMayorAumento}`;
    this.lbltotalNominaNueva.innerHTML = `${totalNominaNueva}`;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
