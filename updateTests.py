import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
TESTS_DIR = ROOT / "tests"
PLANTILLA = SRC / "plantilla.html"
SELECT_JS = SRC / "selectTest.js"


def get_new_js_files():
    """
    Devuelve todos los .js en la raíz del proyecto excepto update_tests.py
    e ignorando archivos del propio sistema.
    """
    files = []
    for f in ROOT.iterdir():
        if f.is_file() and f.suffix == ".js" and f.name not in ["update_tests.py"]:
            # Ignorar archivos que probablemente no son tests crudos
            if "test" not in f.name.lower():
                files.append(f)
    return files


def extract_title(js_path):
    content = js_path.read_text(encoding="utf-8")
    m = re.search(r'const\s+TEST_TITLE\s*=\s*"([^"]+)"', content)
    if not m:
        raise ValueError(f"No se encuentra TEST_TITLE en {js_path}")
    return m.group(1)


def sanitize_folder_name(name):
    """
    Nombres seguros para carpetas: sin espacios ni caracteres raros.
    """
    name = name.strip()
    name = name.replace(" ", "_")
    name = re.sub(r"[^A-Za-z0-9_\-]", "", name)
    return name


def create_test_folder(title, source_js):
    """
    Crea carpeta tests/<titulo>/,
    mueve main.js,
    copia plantilla.html como <titulo>.html
    """
    folder_name = sanitize_folder_name(title)
    folder = TESTS_DIR / folder_name

    folder.mkdir(parents=True, exist_ok=True)

    # Mover el JS del usuario → main.js
    destino_js = folder / "main.js"
    shutil.move(str(source_js), destino_js)

    # Copiar plantilla → test.html
    contenido_plantilla = PLANTILLA.read_text(encoding="utf-8")
    html_dest = folder / f"{folder_name}.html"
    html_dest.write_text(contenido_plantilla, encoding="utf-8")

    print(f"[OK] Creado test: {folder_name}")


def regenerate_select_js():
    """
    IMPORTANTÍSIMO:
    - No añade nada.
    - No deja basura.
    - Reconstruye el array TESTS desde cero,
      leyendo SOLO las carpetas reales que existan.
    """

    test_entries = []

    for folder in sorted(TESTS_DIR.iterdir()):
        if folder.is_dir():
            htmls = list(folder.glob("*.html"))
            if htmls:
                # Ejemplo: tests/Test1/Test1.html
                route = f'tests/{folder.name}/{htmls[0].name}'
                test_entries.append(route)

    # Creamos nuevo array JS completamente desde cero
    nuevo_array = "const TESTS = [\n"
    for r in test_entries:
        nuevo_array += f'  "{r}",\n'
    nuevo_array += "];"

    # Reemplazo seguro dentro de selectTest.js
    contenido_viejo = SELECT_JS.read_text(encoding="utf-8")
    contenido_nuevo = re.sub(
        r"const\s+TESTS\s*=\s*\[[\s\S]*?\];",
        nuevo_array,
        contenido_viejo,
    )

    SELECT_JS.write_text(contenido_nuevo, encoding="utf-8")
    print("[OK] selectTest.js regenerado sin basura.")


def main():
    nuevos_archivos = get_new_js_files()
    if not nuevos_archivos:
        print("No hay nuevos archivos .js para procesar.")
    else:
        for jsfile in nuevos_archivos:
            try:
                title = extract_title(jsfile)
                create_test_folder(title, jsfile)
            except Exception as e:
                print(f"[ERROR] en {jsfile}: {e}")

    regenerate_select_js()
    print("Proceso completado.")


if __name__ == "__main__":
    main()
