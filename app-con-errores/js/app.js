// Actividad: Detectives del error en una pagina web rural.
// Version corregida con validacion, persistencia local y renderizado seguro.

const STORAGE_KEY = "finca-la-esperanza-registros";

const datosPrueba = [
  { fecha: "Lunes", leche: 36, maiz: 90, lluvia: 4, observacion: "Produccion normal y clima estable" },
  { fecha: "Martes", leche: 34, maiz: 85, lluvia: 0, observacion: "Sin lluvia y buena cosecha" },
  { fecha: "Miercoles", leche: 28, maiz: 75, lluvia: 18, observacion: "Lluvia moderada" },
  { fecha: "Jueves", leche: 31, maiz: 82, lluvia: 10, observacion: "Dia estable" },
  { fecha: "Viernes", leche: 22, maiz: 60, lluvia: 45, observacion: "Baja produccion y lluvia fuerte" },
  { fecha: "Sabado", leche: 38, maiz: 95, lluvia: 3, observacion: "Mejor produccion de la semana" },
  { fecha: "Domingo", leche: 25, maiz: 70, lluvia: 20, observacion: "Produccion limite" }
];

let registros = [];

const form = document.getElementById("form-registro");
const fechaInput = document.getElementById("fecha");
const lecheInput = document.getElementById("litros-leche");
const maizInput = document.getElementById("kilos-maiz");
const lluviaInput = document.getElementById("lluvia-mm");
const observacionInput = document.getElementById("observacion");

const totalLecheSalida = document.getElementById("total-leche");
const promedioLecheSalida = document.getElementById("promedio-leche");
const totalMaizSalida = document.getElementById("total-maiz");
const promedioMaizSalida = document.getElementById("promedio-maiz");
const totalLluviaSalida = document.getElementById("total-lluvia");
const diasRegistradosSalida = document.getElementById("dias-registrados");
const resultado = document.getElementById("resultado-resumen");
const mensajesValidacion = document.getElementById("mensajes-validacion");
const panelAlertas = document.getElementById("panel-alertas");
const tabla = document.getElementById("cuerpo-registros");
const grafico = document.getElementById("grafico-leche");
const estadoApp = document.getElementById("estado-app");

const botonDatosPrueba = document.getElementById("btn-datos-prueba");
const botonLimpiar = document.getElementById("btn-limpiar");
const botonExportar = document.getElementById("btn-exportar");

iniciarAplicacion();

function iniciarAplicacion() {
  registros = cargarRegistros();
  actualizarInterfaz();

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const registro = obtenerDatosFormulario();
    const errores = validarRegistro(registro, {
      leche: lecheInput.value,
      maiz: maizInput.value,
      lluvia: lluviaInput.value
    });

    if (errores.length > 0) {
      mostrarMensaje(errores.join(" "), "advertencia");
      return;
    }

    registros.push(registro);
    const guardado = guardarRegistros();
    actualizarInterfaz();
    form.reset();
    fechaInput.focus();
    mostrarMensaje(
      guardado ? "Registro guardado correctamente." : "Registro agregado, pero el navegador no permitio guardarlo.",
      guardado ? "exito" : "advertencia"
    );
  });

  botonDatosPrueba.addEventListener("click", cargarDatosPrueba);
  botonLimpiar.addEventListener("click", limpiarRegistros);
  botonExportar.addEventListener("click", exportarResumen);
}

function obtenerDatosFormulario() {
  return {
    fecha: fechaInput.value.trim(),
    leche: Number(lecheInput.value),
    maiz: Number(maizInput.value),
    lluvia: Number(lluviaInput.value),
    observacion: observacionInput.value.trim()
  };
}

function validarRegistro(registro, valoresOriginales = null) {
  const errores = [];
  const valores = valoresOriginales || {
    leche: String(registro.leche),
    maiz: String(registro.maiz),
    lluvia: String(registro.lluvia)
  };

  if (!registro.fecha) {
    errores.push("Escribe la fecha o el dia del registro.");
  }

  validarNumero(registro.leche, valores.leche, "litros de leche", errores);
  validarNumero(registro.maiz, valores.maiz, "kilos de maiz", errores);
  validarNumero(registro.lluvia, valores.lluvia, "lluvia en mm", errores);

  return errores;
}

function validarNumero(valor, valorOriginal, etiqueta, errores) {
  if (valorOriginal.trim() === "") {
    errores.push(`Completa el campo ${etiqueta}.`);
    return;
  }

  if (!Number.isFinite(valor)) {
    errores.push(`El campo ${etiqueta} debe ser un numero valido.`);
    return;
  }

  if (valor < 0) {
    errores.push(`El campo ${etiqueta} no puede ser negativo.`);
  }
}

function guardarRegistros() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
    return true;
  } catch (error) {
    return false;
  }
}

function cargarRegistros() {
  let datosGuardados = null;

  try {
    datosGuardados = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return [];
  }

  if (!datosGuardados) {
    return [];
  }

  try {
    const datos = JSON.parse(datosGuardados);
    if (!Array.isArray(datos)) {
      return [];
    }

    return datos
      .map((item) => ({
        fecha: String(item.fecha || "").trim(),
        leche: Number(item.leche),
        maiz: Number(item.maiz),
        lluvia: Number(item.lluvia),
        observacion: String(item.observacion || "").trim()
      }))
      .filter((item) => validarRegistro(item).length === 0);
  } catch (error) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (storageError) {
      // El sistema puede seguir funcionando en memoria si el navegador bloquea localStorage.
    }
    return [];
  }
}

function calcularResumen() {
  const cantidad = registros.length;
  const totalLeche = registros.reduce((acumulado, item) => acumulado + item.leche, 0);
  const totalMaiz = registros.reduce((acumulado, item) => acumulado + item.maiz, 0);
  const totalLluvia = registros.reduce((acumulado, item) => acumulado + item.lluvia, 0);

  return {
    cantidad,
    totalLeche,
    promedioLeche: cantidad > 0 ? totalLeche / cantidad : 0,
    totalMaiz,
    promedioMaiz: cantidad > 0 ? totalMaiz / cantidad : 0,
    totalLluvia
  };
}

function actualizarResumen() {
  const resumen = calcularResumen();
  const estadoGeneral = obtenerEstadoGeneral();

  totalLecheSalida.textContent = `${formatearNumero(resumen.totalLeche)} L`;
  promedioLecheSalida.textContent = `${formatearNumero(resumen.promedioLeche)} L`;
  totalMaizSalida.textContent = `${formatearNumero(resumen.totalMaiz)} kg`;
  promedioMaizSalida.textContent = `${formatearNumero(resumen.promedioMaiz)} kg`;
  totalLluviaSalida.textContent = `${formatearNumero(resumen.totalLluvia)} mm`;
  diasRegistradosSalida.textContent = String(resumen.cantidad);

  resultado.className = `resultado estado-${estadoGeneral.tipo}`;
  resultado.textContent = estadoGeneral.texto;
  estadoApp.textContent = resumen.cantidad === 0 ? "Listo para registrar" : `${resumen.cantidad} dias guardados`;
}

function actualizarTabla() {
  limpiarNodo(tabla);

  if (registros.length === 0) {
    const fila = document.createElement("tr");
    fila.className = "fila-vacia";
    const celda = document.createElement("td");
    celda.colSpan = 6;
    celda.textContent = "No hay registros guardados todavia.";
    fila.appendChild(celda);
    tabla.appendChild(fila);
    return;
  }

  registros.forEach((item) => {
    const fila = document.createElement("tr");
    const estado = evaluarRegistro(item);

    agregarCelda(fila, "Dia", item.fecha);
    agregarCelda(fila, "Leche", `${formatearNumero(item.leche)} L`);
    agregarCelda(fila, "Maiz", `${formatearNumero(item.maiz)} kg`);
    agregarCelda(fila, "Lluvia", `${formatearNumero(item.lluvia)} mm`);
    agregarCeldaEstado(fila, "Estado", estado);
    agregarCelda(fila, "Observacion", item.observacion || "Sin observacion");

    tabla.appendChild(fila);
  });
}

function actualizarGrafico() {
  limpiarNodo(grafico);

  if (registros.length === 0) {
    const aviso = document.createElement("p");
    aviso.className = "grafico-vacio";
    aviso.textContent = "Carga o registra datos para ver la comparacion de leche.";
    grafico.appendChild(aviso);
    return;
  }

  const valorMaximo = Math.max(...registros.map((item) => item.leche), 1);

  registros.forEach((item) => {
    const porcentaje = Math.max((item.leche / valorMaximo) * 100, 4);
    const barra = document.createElement("div");
    barra.className = "barra";

    const dia = document.createElement("span");
    dia.className = "barra__dia";
    dia.textContent = item.fecha;

    const pista = document.createElement("span");
    pista.className = "barra__pista";

    const relleno = document.createElement("span");
    relleno.className = "barra__relleno";
    relleno.style.width = `${porcentaje}%`;
    pista.appendChild(relleno);

    const valor = document.createElement("span");
    valor.className = "barra__valor";
    valor.textContent = `${formatearNumero(item.leche)} L`;

    barra.appendChild(dia);
    barra.appendChild(pista);
    barra.appendChild(valor);
    grafico.appendChild(barra);
  });
}

function actualizarAlertas() {
  limpiarNodo(panelAlertas);

  const alertas = crearAlertas();
  alertas.forEach((alerta) => {
    const item = document.createElement("p");
    item.className = `alerta-item estado-${alerta.tipo}`;
    item.textContent = alerta.texto;
    panelAlertas.appendChild(item);
  });
}

function cargarDatosPrueba() {
  registros = datosPrueba.map((item) => ({ ...item }));
  const guardado = guardarRegistros();
  actualizarInterfaz();
  mostrarMensaje(
    guardado ? "Datos de prueba cargados. Revisa el resumen y el viernes critico." : "Datos cargados en pantalla, pero no se pudieron guardar.",
    guardado ? "exito" : "advertencia"
  );
}

function limpiarRegistros() {
  if (registros.length === 0) {
    mostrarMensaje("No hay registros para limpiar.", "advertencia");
    return;
  }

  const confirmar = window.confirm("Se eliminaran todos los registros guardados. Deseas continuar?");
  if (!confirmar) {
    mostrarMensaje("La limpieza fue cancelada.", "advertencia");
    return;
  }

  registros = [];
  const guardado = guardarRegistros();
  actualizarInterfaz();
  mostrarMensaje(
    guardado ? "Todos los registros fueron eliminados." : "Registros eliminados en pantalla, pero el navegador bloqueo el guardado.",
    guardado ? "exito" : "advertencia"
  );
}

function exportarResumen() {
  const resumen = calcularResumen();
  const lineas = [
    "Resumen Finca La Esperanza",
    "===========================",
    `Dias registrados: ${resumen.cantidad}`,
    `Total leche: ${formatearNumero(resumen.totalLeche)} L`,
    `Promedio leche: ${formatearNumero(resumen.promedioLeche)} L`,
    `Total maiz: ${formatearNumero(resumen.totalMaiz)} kg`,
    `Promedio maiz: ${formatearNumero(resumen.promedioMaiz)} kg`,
    `Total lluvia: ${formatearNumero(resumen.totalLluvia)} mm`,
    "",
    "Registros:",
    ...registros.map((item) => {
      const estado = evaluarRegistro(item);
      return `${item.fecha}: ${formatearNumero(item.leche)} L, ${formatearNumero(item.maiz)} kg, ${formatearNumero(item.lluvia)} mm, estado ${estado.nombre}. ${item.observacion || "Sin observacion"}`;
    })
  ];

  const archivo = new Blob([lineas.join("\n")], { type: "text/plain;charset=utf-8" });
  const enlace = document.createElement("a");
  const url = URL.createObjectURL(archivo);
  enlace.href = url;
  enlace.download = "resumen-finca-la-esperanza.txt";
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
  mostrarMensaje("Resumen exportado como archivo de texto.", "exito");
}

function mostrarMensaje(texto, tipo = "vacio") {
  mensajesValidacion.textContent = texto;
  mensajesValidacion.className = `mensaje estado-${tipo}`;
}

function actualizarInterfaz() {
  actualizarResumen();
  actualizarTabla();
  actualizarGrafico();
  actualizarAlertas();
}

function crearAlertas() {
  if (registros.length === 0) {
    return [{ tipo: "vacio", texto: "No hay registros. Carga datos de prueba o registra el primer dia." }];
  }

  const alertas = [];
  const diasLecheBaja = registros.filter((item) => item.leche < 25);
  const diasLecheLimite = registros.filter((item) => item.leche >= 25 && item.leche <= 28);
  const diasLluviaAlta = registros.filter((item) => item.lluvia > 40);
  const diasLluviaModerada = registros.filter((item) => item.lluvia >= 20 && item.lluvia <= 40);

  if (diasLecheBaja.length > 0) {
    alertas.push({
      tipo: "critico",
      texto: `Baja produccion de leche en ${listarDias(diasLecheBaja)}. Revisar alimentacion, salud y rutina de ordeno.`
    });
  }

  if (diasLluviaAlta.length > 0) {
    alertas.push({
      tipo: "critico",
      texto: `Lluvia alta en ${listarDias(diasLluviaAlta)}. Proteger caminos, almacen de maiz y zonas de ordeno.`
    });
  }

  if (diasLecheLimite.length > 0) {
    alertas.push({
      tipo: "advertencia",
      texto: `Produccion de leche en limite en ${listarDias(diasLecheLimite)}. Conviene hacer seguimiento.`
    });
  }

  if (diasLluviaModerada.length > 0) {
    alertas.push({
      tipo: "advertencia",
      texto: `Lluvia moderada en ${listarDias(diasLluviaModerada)}. Mantener drenajes limpios.`
    });
  }

  if (alertas.length === 0) {
    alertas.push({
      tipo: "exito",
      texto: "La semana esta estable: no hay baja produccion ni lluvia alta."
    });
  }

  return alertas;
}

function obtenerEstadoGeneral() {
  if (registros.length === 0) {
    return { tipo: "vacio", texto: "Aun no hay registros." };
  }

  const tieneCritico = registros.some((item) => evaluarRegistro(item).nivel === "critico");
  const tieneAdvertencia = registros.some((item) => evaluarRegistro(item).nivel === "advertencia");

  if (tieneCritico) {
    return { tipo: "critico", texto: "Hay registros criticos. Revisa las recomendaciones antes de cerrar la semana." };
  }

  if (tieneAdvertencia) {
    return { tipo: "advertencia", texto: "Hay datos en observacion. Mantener seguimiento durante la semana." };
  }

  return { tipo: "exito", texto: "Semana estable. Los registros no muestran alertas de produccion o lluvia." };
}

function evaluarRegistro(registro) {
  if (registro.leche < 25 || registro.lluvia > 40) {
    return { nivel: "critico", nombre: "Critico" };
  }

  if ((registro.leche >= 25 && registro.leche <= 28) || (registro.lluvia >= 20 && registro.lluvia <= 40)) {
    return { nivel: "advertencia", nombre: "Advertencia" };
  }

  return { nivel: "normal", nombre: "Normal" };
}

function agregarCelda(fila, etiqueta, texto) {
  const celda = document.createElement("td");
  celda.dataset.label = etiqueta;
  celda.textContent = texto;
  fila.appendChild(celda);
}

function agregarCeldaEstado(fila, etiqueta, estado) {
  const celda = document.createElement("td");
  celda.dataset.label = etiqueta;

  const insignia = document.createElement("span");
  insignia.className = `etiqueta-estado ${estado.nivel}`;
  insignia.textContent = estado.nombre;

  celda.appendChild(insignia);
  fila.appendChild(celda);
}

function limpiarNodo(nodo) {
  while (nodo.firstChild) {
    nodo.removeChild(nodo.firstChild);
  }
}

function listarDias(items) {
  return items.map((item) => item.fecha).join(", ");
}

function formatearNumero(numero) {
  const redondeado = Math.round((numero + Number.EPSILON) * 100) / 100;
  return Number.isInteger(redondeado) ? String(redondeado) : redondeado.toFixed(2);
}
