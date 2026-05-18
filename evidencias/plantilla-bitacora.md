# Bitacora de depuracion

Nombre del estudiante: ____________________________

Grupo: ____________________

Fecha: ____________________

## Registro de errores encontrados

| No. | Archivo | Linea aproximada | Error encontrado | Tipo de error | Herramienta usada | Solucion aplicada | Funciono? |
|---:|---|---:|---|---|---|---|---|
| 1 | `app-con-errores/index.html` | 9 | La ruta del CSS era `estilos.css`, pero el archivo real esta en `css/estilos.css`. | Ruta / archivo no encontrado | Explorador, Network | Cambiar a `href="css/estilos.css"`. | Si |
| 2 | `app-con-errores/index.html` | 89 | La ruta del JS era `app.js`, pero el archivo real esta en `js/app.js`. | Ruta / archivo no encontrado | Explorador, consola, Network | Cambiar a `src="js/app.js"`. | Si |
| 3 | `app-con-errores/index.html` | 13 | El titulo `h1` estaba mal cerrado. | HTML | Inspector / editor | Cerrar con `</h1>`. | Si |
| 4 | `app-con-errores/index.html` | 43 | El boton tenia `type="buttom"`. | HTML / formulario | Inspector / pruebas manuales | Cambiar a `type="submit"`. | Si |
| 5 | `app-con-errores/js/app.js` | 6 | JS buscaba `formRegistro`, pero el HTML tenia `form-registro`. | ID / ejecucion JS | Consola | Usar `getElementById("form-registro")`. | Si |
| 6 | `app-con-errores/js/app.js` | 10-12 | JS buscaba `leche-litros`, `maiz-kilos` y `lluvia`; los IDs reales eran otros. | ID / ejecucion JS | Consola / inspector | Usar `litros-leche`, `kilos-maiz` y `lluvia-mm`. | Si |
| 7 | `app-con-errores/js/app.js` | 19 | JS buscaba `resultadoResumen`, pero el HTML tenia `resultado-resumen`. | ID / salida de datos | Consola / lectura de codigo | Unificar el ID como `resultado-resumen`. | Si |
| 8 | `app-con-errores/js/app.js` | 21 | JS buscaba `tabla-registros`, pero el `tbody` era `cuerpo-registros`. | ID / tabla | Consola / inspector | Usar `getElementById("cuerpo-registros")`. | Si |
| 9 | `app-con-errores/css/estilos.css` | 20 | `backgroud-color` estaba mal escrito. | CSS | Panel de problemas / inspector | Corregir a `background-color`. | Si |
| 10 | `app-con-errores/css/estilos.css` | 38 | `widht` estaba mal escrito. | CSS | Panel de problemas / inspector | Corregir a `width`. | Si |
| 11 | `app-con-errores/css/estilos.css` | 42 | `grid-template-colums` estaba mal escrito. | CSS / responsive | Panel de problemas | Corregir a `grid-template-columns`. | Si |
| 12 | `app-con-errores/css/estilos.css` | 57 | CSS usaba `.tarjeta-principal`, pero HTML usaba `class="tarjeta principal"`. | Selector CSS | Inspector | Cambiar selector a `.principal`. | Si |
| 13 | `app-con-errores/js/app.js` | 30-34 | Los valores numericos del formulario se usaban como texto. | Logica / datos | Prueba manual | Convertir con `Number()`. | Si |
| 14 | `app-con-errores/js/app.js` | 52-57 | Los promedios dividian siempre entre 6. | Logica / calculo | Prueba con CSV | Dividir entre la cantidad real de registros. | Si |
| 15 | `app-con-errores/js/app.js` | 65 | La alerta de baja produccion se activaba con promedio alto. | Logica / alerta | Prueba con datos conocidos | Aplicar umbrales correctos por registro. | Si |
| 16 | `app-con-errores/js/app.js` | 24-43 | No habia validacion profesional para campos vacios, no numericos o negativos. | Validacion | Prueba manual | Crear `validarRegistro()` y bloquear valores invalidos. | Si |
| 17 | `app-con-errores/index.html` | 50-75 | El resumen no mostraba total de lluvia ni dias registrados. | Requisito faltante | README / casos de prueba | Agregar indicadores `total-lluvia` y `dias-registrados`. | Si |
| 18 | `app-con-errores/js/app.js` | 77-84 | La tabla usaba `innerHTML` con observaciones del usuario. | Seguridad | Revision tecnica | Crear filas con `createElement()` y `textContent`. | Si |

## Clasificacion de errores

- [x] Error de ruta o archivo no encontrado.
- [x] Error de etiqueta HTML.
- [x] Error de estilo CSS.
- [x] Error de identificador `id`.
- [x] Error de ejecucion en JavaScript.
- [x] Error logico en calculos.
- [x] Error de validacion de datos.
- [x] Otro: seguridad al insertar datos del usuario.

## Herramientas usadas

- [x] Explorador de VS Code.
- [x] Panel de problemas de VS Code.
- [x] Consola del navegador.
- [x] Inspector del navegador.
- [x] Pestana Network / Red.
- [x] Pruebas manuales con datos conocidos.
- [x] Validador basico del proyecto.

## Reflexion breve

1. Cual fue el error mas dificil de corregir?

Respuesta: La parte mas delicada fue corregir la logica completa de JavaScript, porque varios errores se mezclaban: IDs incorrectos, textos tratados como numeros, promedios mal calculados y alertas invertidas.

2. Que herramienta te ayudo mas?

Respuesta: La consola del navegador ayuda a detectar errores de JavaScript, y Network ayuda a confirmar rutas rotas de CSS o JS.

3. Que aprendiste sobre la importancia de probar antes de entregar?

Respuesta: Probar con datos conocidos permite comprobar si la pagina solo "se ve bien" o si realmente calcula, valida y guarda la informacion correctamente.
