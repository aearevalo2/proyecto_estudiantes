var Estudiante = /** @class */ (function () {
    function Estudiante(id, nombre, edad, carrera, promedio, activo) {
        if (activo === void 0) { activo = true; }
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
        this.promedio = promedio;
        this.activo = activo;
    }
    return Estudiante;
}());
var SistemaEstudiantes = /** @class */ (function () {
    function SistemaEstudiantes() {
        this.estudiantes = [];
    }
    SistemaEstudiantes.prototype.agregar = function (est) {
        // Validar ID repetido
        for (var _i = 0, _a = this.estudiantes; _i < _a.length; _i++) {
            var e = _a[_i];
            if (e.id === est.id) {
                return { ok: false, mensaje: "El ID ya existe" };
            }
        }
        // Validar edad
        if (est.edad < 15 || est.edad > 80) {
            return { ok: false, mensaje: "Edad inválida" };
        }
        // Validar promedio
        if (est.promedio < 0 || est.promedio > 10) {
            return { ok: false, mensaje: "Promedio inválido" };
        }
        this.estudiantes.push(est);
        return { ok: true, mensaje: "Estudiante agregado", data: est };
    };
    SistemaEstudiantes.prototype.listar = function () {
        return this.estudiantes;
    };
    SistemaEstudiantes.prototype.buscarPorId = function (id) {
        for (var _i = 0, _a = this.estudiantes; _i < _a.length; _i++) {
            var est = _a[_i];
            if (est.id === id) {
                return { ok: true, mensaje: "Estudiante encontrado", data: est };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    };
    SistemaEstudiantes.prototype.actualizarPromedio = function (id, nuevoPromedio) {
        if (nuevoPromedio < 0 || nuevoPromedio > 10) {
            return { ok: false, mensaje: "Promedio inválido" };
        }
        for (var _i = 0, _a = this.estudiantes; _i < _a.length; _i++) {
            var est = _a[_i];
            if (est.id === id) {
                est.promedio = nuevoPromedio;
                return { ok: true, mensaje: "Promedio actualizado", data: est };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    };
    SistemaEstudiantes.prototype.cambiarEstado = function (id, activo) {
        for (var _i = 0, _a = this.estudiantes; _i < _a.length; _i++) {
            var est = _a[_i];
            if (est.id === id) {
                est.activo = activo;
                return { ok: true, mensaje: "Estado actualizado", data: est };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    };
    SistemaEstudiantes.prototype.listarActivos = function () {
        var activos = [];
        for (var _i = 0, _a = this.estudiantes; _i < _a.length; _i++) {
            var est = _a[_i];
            if (est.activo) {
                activos.push(est);
            }
        }
        return activos;
    };
    SistemaEstudiantes.prototype.promedioGeneral = function () {
        if (this.estudiantes.length === 0)
            return 0;
        var suma = 0;
        for (var _i = 0, _a = this.estudiantes; _i < _a.length; _i++) {
            var est = _a[_i];
            suma += est.promedio;
        }
        return suma / this.estudiantes.length;
    };
    return SistemaEstudiantes;
}());
function mostrarMenu() {
    console.log("===== SISTEMA DE ESTUDIANTES =====");
    console.log("1. Agregar estudiante");
    console.log("2. Listar estudiantes");
    console.log("3. Buscar por ID");
    console.log("4. Actualizar promedio");
    console.log("5. Cambiar estado");
    console.log("6. Listar activos");
    console.log("7. Promedio general");
    console.log("=================================");
}
function ejecutarDemo(sistema) {
    console.log("\n--- DEMO DEL SISTEMA ---\n");
    // Agregar 3 estudiantes
    console.log(sistema.agregar(new Estudiante(1, "Ana", 20, "Educación", 8.5)));
    console.log(sistema.agregar(new Estudiante(2, "Luis", 22, "Sistemas", 9)));
    console.log(sistema.agregar(new Estudiante(3, "María", 19, "Inicial", 7.8)));
    // Listar todos
    console.log("\nLista de estudiantes:");
    console.log(sistema.listar());
    // Buscar por ID
    console.log("\nBuscar estudiante con ID 2:");
    console.log(sistema.buscarPorId(2));
    // Actualizar promedio
    console.log("\nActualizar promedio del ID 2:");
    console.log(sistema.actualizarPromedio(2, 9.5));
    // Cambiar estado
    console.log("\nCambiar estado a inactivo (ID 3):");
    console.log(sistema.cambiarEstado(3, false));
    // Listar activos
    console.log("\nEstudiantes activos:");
    console.log(sistema.listarActivos());
    // Promedio general
    console.log("\nPromedio general del curso:");
    console.log(sistema.promedioGeneral());
}
mostrarMenu();
var sistema = new SistemaEstudiantes();
ejecutarDemo(sistema);
