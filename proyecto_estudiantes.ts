interface IEstudiante {
  id: number;
  nombre: string;
  edad: number;
  carrera: string;
  activo: boolean;
  promedio: number;
}

interface IResultado<T> {
  ok: boolean;
  mensaje: string;
  data?: T;
}

class Estudiante implements IEstudiante {
  constructor(
    public id: number,
    public nombre: string,
    public edad: number,
    public carrera: string,
    public promedio: number,
    public activo: boolean = true
  ) {}
}

class SistemaEstudiantes {
  private estudiantes: Estudiante[] = [];

  agregar(est: Estudiante): IResultado<Estudiante> {
    for (let e of this.estudiantes) {
      if (e.id === est.id) return { ok: false, mensaje: "ID repetido" };
    }
    if (est.edad < 15 || est.edad > 80) return { ok: false, mensaje: "Edad inválida" };
    if (est.promedio < 0 || est.promedio > 10) return { ok: false, mensaje: "Promedio inválido" };

    this.estudiantes.push(est);
    return { ok: true, mensaje: "Agregado", data: est };
  }

  listar(): Estudiante[] {
    return this.estudiantes;
  }

  buscarPorId(id: number): IResultado<Estudiante> {
    for (let e of this.estudiantes) {
      if (e.id === id) return { ok: true, mensaje: "Encontrado", data: e };
    }
    return { ok: false, mensaje: "No existe" };
  }

  actualizarPromedio(id: number, p: number): IResultado<Estudiante> {
    if (p < 0 || p > 10) return { ok: false, mensaje: "Promedio inválido" };

    for (let e of this.estudiantes) {
      if (e.id === id) {
        e.promedio = p;
        return { ok: true, mensaje: "Actualizado", data: e };
      }
    }
    return { ok: false, mensaje: "No existe" };
  }

  cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
    for (let e of this.estudiantes) {
      if (e.id === id) {
        e.activo = activo;
        return { ok: true, mensaje: "Estado cambiado", data: e };
      }
    }
    return { ok: false, mensaje: "No existe" };
  }

  listarActivos(): Estudiante[] {
    const activos: Estudiante[] = [];
    for (let e of this.estudiantes) {
      if (e.activo) activos.push(e);
    }
    return activos;
  }

  promedioGeneral(): number {
    let suma = 0;
    for (let e of this.estudiantes) suma += e.promedio;
    return this.estudiantes.length ? suma / this.estudiantes.length : 0;
  }
}

const sistema = new SistemaEstudiantes();

console.log(sistema.agregar(new Estudiante(1, "Ana", 20, "Educación", 8.5)));
console.log(sistema.agregar(new Estudiante(2, "Luis", 22, "Sistemas", 9)));
console.log(sistema.agregar(new Estudiante(3, "María", 19, "Inicial", 7.8)));

console.log(sistema.listar());
console.log(sistema.buscarPorId(2));
console.log(sistema.actualizarPromedio(2, 9.5));
console.log(sistema.cambiarEstado(3, false));
console.log(sistema.listarActivos());
console.log(sistema.promedioGeneral());
