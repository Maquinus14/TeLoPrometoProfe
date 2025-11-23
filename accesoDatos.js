// Librería de acceso a datos

// Acceso a las funciones de lectura/escritura de ficheros en NodeJS en forma de promesas
// Las funciones a utilizar son:
// fs.readFile(RUTA_FICHERO) - Para leer el contenido de un fichero. Devuelve una promesa.
// fs.writeFile(RUTA_FICHERO, DATOS_EN_FORMATO_TEXTO) - Para escribir el contenido de un fichero. Devuelve una promesa.
import { promises as fs } from "fs";

// Ruta del fichero de almacenamiento de datos
let ficheroDatos = "./datos.json";

// Para actualizar el fichero de datos en los tests
function cambiarFicheroDatos(nombre) {
  ficheroDatos = nombre;
}

// Debe devolver una promesa que cuando se resuelva devuelva el array de gastos del usuario
function obtenerGastosUsuario(usuario) {
  return fs.readFile(ficheroDatos, "utf-8").then((datosTexto) => {
    const datos = JSON.parse(datosTexto);
    if (datos.hasOwnProperty(usuario)) {
      return datos[usuario];
    } else {
      return [];
    }
  });
}

// Debe devolver una promesa. Cuando se resuelva se debe haber añadido un nuevo gasto al usuario
// y actualizado el fichero de datos
function anyadirGastoUsuario(usuario, gasto) {
  return fs.readFile(ficheroDatos, "utf-8").then((datosTexto) => {
    const datos = JSON.parse(datosTexto);
    if (!datos.hasOwnProperty(usuario)) {
      datos[usuario] = [];
    }
    datos[usuario].push(gasto);
    return fs.writeFile(ficheroDatos, JSON.stringify(datos, null, 2));
  });
}

// Debe devolver una promesa. Cuando se resuelva se debe haber modificado el gasto del usuario
// y actualizado el fichero de datos
function actualizarGastoUsuario(usuario, gastoId, nuevosDatos) {
  return fs.readFile(ficheroDatos, "utf-8").then((datosTexto) => {
    const datos = JSON.parse(datosTexto);

    if (!datos.hasOwnProperty(usuario)) {
      return Promise.reject(new Error(`Usuario ${usuario} no encontrado`));
    }

    const gastos = datos[usuario];
    const index = gastos.findIndex((g) => g.id === gastoId);

    if (index === -1) {
      return Promise.reject(
        new Error(
          `Gasto con id ${gastoId} no encontrado para el usuario ${usuario}`
        )
      );
    }

    // El test exige reemplazar completamente el gasto
    gastos[index] = nuevosDatos;

    return fs.writeFile(ficheroDatos, JSON.stringify(datos, null, 2));
  });
}

// Debe devolver una promesa. Cuando se resuelva se debe haber eliminado el gasto del usuario
// y actualizado el fichero de datos
function borrarGastoUsuario(usuario, gastoId) {
  return fs.readFile(ficheroDatos, "utf-8").then((datosTexto) => {
    const datos = JSON.parse(datosTexto);
    if (!datos.hasOwnProperty(usuario)) {
      return Promise.reject(new Error(`Usuario ${usuario} no encontrado`));
    }
    const gastos = datos[usuario];
    const index = gastos.findIndex((g) => g.id === gastoId);
    if (index === -1) {
      return Promise.reject(
        new Error(
          `Gasto con id ${gastoId} no encontrado para el usuario ${usuario}`
        )
      );
    }
    gastos.splice(index, 1);
    return fs.writeFile(ficheroDatos, JSON.stringify(datos, null, 2));
  });
}

// Exportación de funciones
// Normalmente en NodeJS se utiliza el sistema CommonJS,
// pero se ha configurado el proyecto para que utilice módulos indicando
// 'type = module' en el archivo 'package.json'
export {
  obtenerGastosUsuario,
  anyadirGastoUsuario,
  actualizarGastoUsuario,
  borrarGastoUsuario,
  // Para poder utilizar uno distinto en los tests y no interferir con los datos reales
  cambiarFicheroDatos,
};
