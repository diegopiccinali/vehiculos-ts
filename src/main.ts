import { Vehiculo } from './Vehiculo';
import { Camion } from './Camion';
import { Flota } from './Flota';


// Función principal que demuestra todo el sistema
function main() {
    console.log("=== SISTEMA DE GESTIÓN DE FLOTA DE VEHÍCULOS ===\n");
    
    // ========== CREACIÓN DE VEHÍCULOS ==========
    console.log("1. CREANDO VEHÍCULOS...\n");
    
    // Crear algunos vehículos base
    const vehiculo1 = new Vehiculo("ABC-123", "Toyota", "Hilux", 2020, 50000);
    const vehiculo2 = new Vehiculo("XYZ-789", "Ford", "Transit", 2022, 15000);
    
    // Crear camiones (herencia de Vehiculo)
    const camion1 = new Camion(
        "CAM-001", 
        "Mercedes-Benz", 
        "Actros", 
        2019, 
        120000,
        20000, // capacidad de carga: 20,000 kg
        true,  // tiene refrigeración
        "Alimentos" // tipo de mercancía
    );
    
    const camion2 = new Camion(
        "CAM-002",
        "Volvo",
        "FH16",
        2021,
        80000,
        25000, // capacidad de carga: 25,000 kg
        false, // no tiene refrigeración
        "Materiales de construcción"
    );
    
    // ========== DEMOSTRACIÓN DE HERENCIA ==========
    console.log("\n2. DEMOSTRACIÓN DE HERENCIA:\n");
    
    // Los camiones pueden usar métodos de Vehiculo
    console.log("Camión 1 viajando 300 km:");
    camion1.viajar(300);
    console.log(`Kilometraje actual: ${camion1.getKilometraje()} km\n`);
    
    // Los camiones tienen métodos específicos
    console.log("Cargando mercancía en Camión 2:");
    camion2.cargarMercancia(22000, "Madera");
    console.log(`Tipo de mercancía actual: ${camion2.getTipoMercancia()}\n`);
    
    // Polimorfismo: ambos tipos pueden usar obtenerInfo()
    console.log("Información del Vehículo 1:");
    console.log(vehiculo1.obtenerInfo());
    
    console.log("\nInformación del Camión 1:");
    console.log(camion1.obtenerInfo());
    
    // ========== CREACIÓN DE FLOTA (COMPOSICIÓN) ==========
    console.log("\n3. CREANDO Y GESTIONANDO FLOTA...\n");
    
    // Crear una flota (composición con Vehiculo)
    const flotaPrincipal = new Flota("Logística Norte", "Madrid");
    
    // Agregar vehículos a la flota
    console.log("Agregando vehículos a la flota:");
    flotaPrincipal.agregarVehiculo(vehiculo1);
    flotaPrincipal.agregarVehiculo(vehiculo2);
    flotaPrincipal.agregarVehiculo(camion1);
    flotaPrincipal.agregarVehiculo(camion2);
    
    // Intentar agregar un vehículo duplicado (debería fallar)
    flotaPrincipal.agregarVehiculo(vehiculo1);
    
    // ========== OPERACIONES CON LA FLOTA ==========
    console.log("\n4. OPERACIONES CON LA FLOTA:\n");
    
    // Mostrar información de la flota
    console.log(flotaPrincipal.obtenerInfoFlota());
    
    // Buscar un vehículo específico
    console.log("\nBuscando vehículo con matrícula CAM-001:");
    const vehiculoEncontrado = flotaPrincipal.buscarVehiculo("CAM-001");
    if (vehiculoEncontrado) {
        console.log("Vehículo encontrado:");
        console.log(vehiculoEncontrado.obtenerInfo());
    }
    
    // Filtrar vehículos por marca
    console.log("\nVehículos de marca Mercedes-Benz:");
    const mercedes = flotaPrincipal.filtrarPorMarca("Mercedes-Benz");
    console.log(`Encontrados: ${mercedes.length} vehículo(s)`);
    
    // Obtener solo camiones
    console.log("\nTodos los camiones de la flota:");
    const camiones = flotaPrincipal.obtenerCamiones();
    camiones.forEach(camion => {
        console.log(`- ${camion.getMatricula()}: ${camion.getMarca()} ${camion.getModel()}`);
        console.log(`  Refrigeración: ${camion.getTieneRefrigeracion() ? 'Sí' : 'No'}`);
        console.log(`  Capacidad: ${camion.getCapacidadCarga()} kg`);
    });
    
    // Calcular costo de viaje para un camión
    console.log("\nCalculando costo de viaje para Camión 1:");
    const distancia = 500; // km
    const costoPorKm = 2.5; // euros/km
    const costoViaje = camion1.calcularCostoViaje(distancia, costoPorKm);
    console.log(`Distancia: ${distancia} km, Costo: ${costoViaje} €`);
    
    // Calcular antigüedad de vehículos
    console.log("\nVehículos con más de 3 años de antigüedad:");
    const vehiculosAntiguos = flotaPrincipal.obtenerVehiculosAntiguos(3);
    console.log(`Encontrados: ${vehiculosAntiguos.length} vehículo(s)`);
    vehiculosAntiguos.forEach(v => {
        const antiguedad = v.calcularAntiguedad(new Date().getFullYear());
        console.log(`- ${v.getMatricula()}: ${v.getMarca()} ${v.getModel()} (${antiguedad} años)`);
    });
    
    // ========== DEMOSTRACIÓN DE COMPOSICIÓN ==========
    console.log("\n5. DEMOSTRACIÓN DE COMPOSICIÓN:\n");
    
    // Listar todos los vehículos de la flota
    flotaPrincipal.listarVehiculos();
    
    // Remover un vehículo de la flota
    console.log("\nRemoviendo vehículo ABC-123 de la flota:");
    flotaPrincipal.removerVehiculo("ABC-123");
    
    // Mostrar estado actual de la flota
    console.log(`\nCantidad de vehículos después de remover: ${flotaPrincipal.getCantidadVehiculos()}`);
    
    // ========== RESULTADOS FINALES ==========
    console.log("\n=== RESUMEN FINAL ===");
    console.log(flotaPrincipal.obtenerInfoFlota());
    console.log("\n¡Sistema demostrado exitosamente!");
}


// Ejecutar la función principal
main();
