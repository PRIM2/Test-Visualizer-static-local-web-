README.md

Fecha desarrollo: 24/11/2025
Autor: Ferran Garcia Berenguer



-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-
-*-*-*-* DESCRIPCION GENERAL *-*-*-*-
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

Este proyecto es un visualizador de tests completamente estático. Puede abrirse directamente con doble clic en index.html sin necesidad de ejecutar ningún servidor web.
El objetivo es permitir crear, organizar y ejecutar múltiples exámenes tipo test utilizando únicamente archivos HTML y JavaScript, manteniendo una estructura estable, clara y fácil de mantener.

Cada test se describe mediante un archivo JavaScript que contiene dos elementos fundamentales:

Un título definido como const TEST_TITLE = "...".

Una estructura QUESTIONS con las preguntas del examen.

El sistema está diseñado para que el usuario pueda añadir nuevos tests sin modificar manualmente la estructura del proyecto. Para ello se incluye un script en Python que automatiza la creación de carpetas, la copia de plantillas HTML y la actualización del índice.

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-
-*-*-*-* ESTRUCTURA PROYECTO *-*-*-*-
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

/
index.html
update_tests.py
<archivos .js nuevos colocados por el usuario>

src/
    plantilla.html
    selectTest.js
    tests.js
    stylesSelect.css
    stylesTest.css

tests/
    Test1/
        main.js
        Test1.html
    Test2/
        main.js
        Test2.html
    ...


Descripción de cada elemento:
· index.html
    Página principal que muestra la lista de tests disponibles.

· update_tests.py
    Script de mantenimiento que procesa nuevos archivos .js y genera toda la estructura necesaria para cada test.

· src/plantilla.html
    Plantilla base que se usa para generar el HTML de cada test.

· src/selectTest.js
    Archivo que contiene la constante TESTS con todos los tests disponibles. Este archivo se actualiza automáticamente.

· src/tests.js
    Lógica general del motor del examen (presentación de preguntas, cálculo de resultados, etc.).

· Carpeta tests/*
    Cada test tiene su propia carpeta. Dentro de ella se guardan:

· main.js: archivo del test con su título y preguntas.
    Un archivo HTML con el nombre del test, generado automáticamente desde la plantilla.


-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-
-*-*-*-* FUNCIONAMIENTO TEST *-*-*-*-
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

· Cada test se encuentra dentro de una carpeta propia dentro de /tests.
    Los elementos mínimos que componen un test son:
        main.js, que contiene:
        El título en la constante TEST_TITLE.
        La estructura QUESTIONS con todas las preguntas.
        Un archivo HTML generado a partir de src/plantilla.html.

Gracias a esta organización, los tests son completamente independientes y no requieren código adicional.


· El rol del script update_tests.py
    El script update_tests.py automatiza por completo la incorporación de nuevos tests y el mantenimiento de los existentes. Su funcionamiento es el siguiente:
    Busca en la raíz del proyecto todos los archivos .js que el usuario haya colocado y que aún no formen parte de ningún test.
    Extrae del archivo la línea const TEST_TITLE = "...", que sirve para nombrar la carpeta y el HTML del test.
    Crea una carpeta en /tests/ con un nombre derivado del título.
    Mueve el archivo .js y lo renombra a main.js dentro de su nueva carpeta.
    Copia plantilla.html dentro de la carpeta del test, generando un HTML con el nombre del test.
    Reconstruye completamente el array TESTS dentro de selectTest.js, leyendo únicamente las carpetas existentes en /tests/.
    Si existen tests eliminados manualmente, estos desaparecen automáticamente del índice. No se conservan referencias "muertas".

En resumen, el script siempre reconstruye el índice desde cero, garantizando que solo aparezcan los tests reales presentes en el sistema.


-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-
-*-*-*-* AÑADIR NUEVO TEST  *-*-*-*-
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

· Crear un archivo .js junto a index.html.
    Ejemplo: mi_examen.js.

    En ese archivo incluir al menos:

    const TEST_TITLE = "Nombre del examen";
    const QUESTIONS = [ ... ];

· Ejecutar el script:
    python3 updateTests.py

El test aparecerá automáticamente en index.html y tendrá su carpeta propia dentro de /tests/.
Cómo limpiar tests eliminados
No es necesario ejecutar ninguna tarea de limpieza manual.
Si se elimina una carpeta dentro de /tests/, al ejecutar el script nuevamente, la entrada correspondiente será eliminada automáticamente del índice, ya que este se reconstruye completamente en cada ejecución.


-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-
-*-*-*-* CONSIDERACION FINAL *-*-*-*-
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

· Todo el sistema funciona exclusivamente con archivos estáticos.
· No utiliza módulos ES, fetch ni técnicas que requieran servidor.
· Es compatible con navegadores modernos accediendo mediante file://.
· La plantilla plantilla.html puede modificarse si se desea personalizar la apariencia de todos los tests.
· Cada test es completamente independiente y puede distribuirse o modificarse sin afectar a los demás.