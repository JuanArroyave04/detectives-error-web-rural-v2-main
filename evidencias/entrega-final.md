# Entrega final de la actividad

Nombre: ____________________________

Grupo: ____________________

Fecha: ____________________

## 1. Resumen del trabajo realizado

Se corrigio la aplicacion de la Finca La Esperanza para que registre produccion diaria, valide datos, calcule totales y promedios, muestre alertas, guarde registros en `localStorage`, cargue datos de prueba, exporte un resumen y presente la informacion con una interfaz responsive y accesible.

Tambien se creo una copia inicial de la version rota en `app-original-con-errores/`, una version de referencia docente en `app-referencia-docente/` y documentos de apoyo en `docente/`.

## 2. Errores principales corregidos

1. Rutas rotas de CSS y JavaScript.
2. Etiqueta `h1` mal cerrada y boton con tipo incorrecto.
3. IDs del HTML y JavaScript no coincidentes.
4. Propiedades CSS mal escritas y selector principal incorrecto.
5. Datos numericos usados como texto.
6. Promedios divididos por una cantidad fija.
7. Logica de alerta de baja produccion invertida.
8. Falta de validacion de campos vacios, no numericos y negativos.
9. Falta de total de lluvia y dias registrados.
10. Insercion insegura de observaciones con `innerHTML`.

## 3. Herramientas usadas

Explorador de VS Code, consola del navegador, inspector, pestana Network, lectura de codigo, pruebas manuales con datos conocidos y `python herramientas/validador-basico.py`.

## 4. Resultados de prueba

Despues de cargar los 7 datos de prueba:

| Indicador | Resultado obtenido |
|---|---:|
| Total de leche | 214 L |
| Promedio diario de leche | 30.57 L |
| Total de maiz | 557 kg |
| Promedio diario de maiz | 79.57 kg |
| Total de lluvia | 100 mm |
| Dias registrados | 7 |

El viernes queda marcado como `Critico` porque registra `22 L` de leche y `45 mm` de lluvia.

## 5. Capturas requeridas

No se deben inventar capturas. Pegar aqui capturas reales tomadas por el estudiante:

### Captura 1: pagina funcionando

Pegar una captura donde se vea la app con los datos de prueba cargados, el resumen y el panel de alertas.

### Captura 2: consola sin errores

Pegar una captura de DevTools > Console despues de cargar la pagina y usar los botones principales.

### Captura 3: tabla de registros

Pegar una captura donde se vean los 7 registros y el viernes marcado como critico.

## 6. Reflexion final

La depuracion inicial ayuda a entregar paginas mas confiables porque obliga a revisar rutas, estructura HTML, estilos, errores de consola, validaciones, calculos y seguridad antes de que el usuario final use la aplicacion.
