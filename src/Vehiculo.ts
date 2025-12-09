export class Vehiculo {
    private matricula: string;
    private marca: string;
    private modelo: string;
    private anio: number;
    private kilometraje: number;

    constructor(matricula: string, marca: string, modelo: string, anio: number, kilometraje: number) {
        this.matricula = matricula;
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
        this.kilometraje = kilometraje;
    }

    viajar(distancia: number): void {
        if (distancia <= 0) {
            console.log("La distancia debe ser mayor que cero.");
            return;
        }
        this.kilometraje += distancia;
        console.log(`El vehículo ${this.matricula} viajó ${distancia} km.`);
    }

    obtenerInfo(): string {
        return `Vehículo:
  Matrícula: ${this.matricula}
  Marca: ${this.marca}
  Modelo: ${this.modelo}
  Año: ${this.anio}
  Kilometraje: ${this.kilometraje} km`;
    }

    calcularAntiguedad(anioActual: number): number {
        return anioActual - this.anio;
    }

    getMatricula(): string { return this.matricula; }
    getMarca(): string { return this.marca; }
    getModel(): string { return this.modelo; }
    getKilometraje(): number { return this.kilometraje; }
}
