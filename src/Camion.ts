import { Vehiculo } from "./Vehiculo";

export class Camion extends Vehiculo {
    private capacidadCarga: number;
    private tieneRefrigeracion: boolean;
    private tipoMercancia: string;

    constructor(
        matricula: string,
        marca: string,
        modelo: string,
        anio: number,
        kilometraje: number,
        capacidadCarga: number,
        tieneRefrigeracion: boolean,
        tipoMercancia: string
    ) {
        super(matricula, marca, modelo, anio, kilometraje);
        this.capacidadCarga = capacidadCarga;
        this.tieneRefrigeracion = tieneRefrigeracion;
        this.tipoMercancia = tipoMercancia;
    }

    cargarMercancia(cantidadKg: number, tipo: string): void {
        if (cantidadKg > this.capacidadCarga) {
            console.log(`No se puede cargar ${cantidadKg} kg. Capacidad máxima: ${this.capacidadCarga} kg.`);
            return;
        }
        this.tipoMercancia = tipo;
        console.log(`Mercancía cargada (${tipo} – ${cantidadKg} kg).`);
    }

    calcularCostoViaje(distancia: number, costoPorKm: number): number {
        return distancia * costoPorKm;
    }

    obtenerInfo(): string {
        return `Camión:
  Matrícula: ${this.getMatricula()}
  Marca: ${this.getMarca()}
  Modelo: ${this.getModel()}
  Refrigeración: ${this.tieneRefrigeracion ? 'Sí' : 'No'}
  Capacidad de carga: ${this.capacidadCarga} kg
  Tipo de mercancía: ${this.tipoMercancia}
  Kilometraje: ${this.getKilometraje()} km`;
    }

    getCapacidadCarga(): number { return this.capacidadCarga; }
    getTieneRefrigeracion(): boolean { return this.tieneRefrigeracion; }
    getTipoMercancia(): string { return this.tipoMercancia; }
}
