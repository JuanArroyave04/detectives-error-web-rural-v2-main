# Detectives del error en una pagina web rural - Version 2

## Proposito

Esta actividad trabaja pruebas y depuracion inicial en HTML, CSS y JavaScript usando un caso rural: la Finca La Esperanza. La meta es aprender a encontrar errores, justificar correcciones y comprobar resultados con datos conocidos.

La version final incluida en este proyecto conserva el enfoque educativo y agrega una aplicacion corregida, evidencias completas y material de apoyo docente.

## Caso: Finca La Esperanza

La pagina permite registrar la produccion diaria de una finca:

- Fecha o dia.
- Litros de leche.
- Kilos de maiz.
- Lluvia en milimetros.
- Observaciones del dia.

Con esos datos muestra:

- Total de leche.
- Promedio diario de leche.
- Total de maiz.
- Promedio diario de maiz.
- Total de lluvia.
- Dias registrados.
- Alertas y recomendaciones.
- Tabla de registros.
- Grafico de barras de leche por dia.

## Estructura final del proyecto

```text
detectives-error-web-rural-v2-main/
|
|-- README.md
|-- abrir-en-vscode.code-workspace
|
|-- app-original-con-errores/
|   |-- index.html
|   |-- css/
|   |   |-- estilos.css
|   |-- js/
|       |-- app.js
|
|-- app-con-errores/
|   |-- index.html
|   |-- css/
|   |   |-- estilos.css
|   |-- js/
|       |-- app.js
|
|-- app-referencia-docente/
|   |-- index.html
|   |-- css/
|   |   |-- estilos.css
|   |-- js/
|       |-- app.js
|
|-- datos/
|   |-- produccion_finca_esperanza.csv
|   |-- casos-de-prueba.md
|
|-- evidencias/
|   |-- plantilla-bitacora.md
|   |-- micro-quiz.md
|   |-- glosario-comandos-y-menus.md
|   |-- lista-chequeo.md
|   |-- entrega-final.md
|   |-- rubrica.md
|
|-- docente/
|   |-- guia-rapida-docente.md
|   |-- solucion-orientadora.md
|   |-- respuestas-micro-quiz.md
|
|-- herramientas/
|   |-- validador-basico.py
|
|-- pistas/
    |-- pistas-graduales.md
```

## Para que sirve cada carpeta

- `app-original-con-errores/`: copia de la version rota original. Se conserva como evidencia inicial.
- `app-con-errores/`: aplicacion corregida para entrega y evaluacion.
- `app-referencia-docente/`: copia limpia de la aplicacion final para revision docente.
- `datos/`: CSV y casos de prueba con resultados esperados.
- `evidencias/`: bitacora, checklist, micro-quiz, glosario y entrega final.
- `docente/`: guia rapida, solucion orientadora y respuestas del micro-quiz.
- `herramientas/`: validador basico del proyecto.
- `pistas/`: ayudas graduales para orientar la depuracion.

## Como probar la aplicacion

1. Abrir el archivo:

```text
app-con-errores/index.html
```

2. Presionar el boton:

```text
Cargar datos de prueba
```

3. Verificar estos resultados:

| Indicador | Resultado esperado |
|---|---:|
| Total leche | 214 L |
| Promedio leche | 30.57 L |
| Total maiz | 557 kg |
| Promedio maiz | 79.57 kg |
| Total lluvia | 100 mm |
| Dias registrados | 7 |

4. Confirmar que el viernes aparece como `Critico`.
5. Abrir DevTools con `F12` o `Ctrl + Shift + I`.
6. Revisar la pestana `Console` y confirmar que no hay errores.
7. Probar un valor negativo y confirmar que el sistema lo bloquea.
8. Probar fecha vacia y confirmar que el sistema muestra un mensaje.
9. Presionar `Exportar resumen` y revisar la descarga del archivo `.txt`.
10. Recargar la pagina y confirmar que los registros siguen visibles por `localStorage`.

## Como ejecutar el validador

Desde la carpeta principal:

```bash
python herramientas/validador-basico.py
```

Resultado esperado:

```text
Resultado orientador: 17/17
```

El validador es una ayuda automatica. No reemplaza la revision visual, las capturas reales ni la explicacion de la bitacora.

## Evidencias de entrega

Completar y revisar:

- `evidencias/plantilla-bitacora.md`
- `evidencias/entrega-final.md`
- `evidencias/lista-chequeo.md`
- `evidencias/micro-quiz.md`
- `evidencias/glosario-comandos-y-menus.md`

Las capturas deben ser reales. Si no se han tomado, usar los espacios de `evidencias/entrega-final.md` para pegarlas despues.

## Mejoras implementadas

- Rutas de CSS y JavaScript corregidas.
- HTML semantico y accesible.
- CSS responsive con tarjetas, tabla adaptable y estados visuales.
- Validacion de campos vacios, numeros invalidos y valores negativos.
- Calculo correcto de totales, promedios, lluvia y dias registrados.
- Alertas por baja leche, lluvia moderada y lluvia alta.
- Recomendaciones automaticas.
- Tabla renderizada con `createElement()` y `textContent`.
- Grafico de barras con ancho relativo al valor maximo.
- Persistencia con `localStorage`.
- Botones para cargar prueba, limpiar y exportar resumen.
- Carpeta docente y referencia final creadas.

## Recomendacion de trabajo

Usar este ciclo:

```text
Observar -> Probar -> Leer error -> Formular hipotesis -> Corregir -> Probar otra vez -> Documentar
```

La meta no es solo que la pagina funcione. La meta es poder explicar que fallaba, como se corrigio y como se comprobo.
