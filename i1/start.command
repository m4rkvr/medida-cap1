#!/bin/bash
# ============================================================
#  Medida — arranque
#  Doble clic en Finder, o ./start.command desde la terminal.
# ============================================================

# Se sirve desde la carpeta PADRE, no desde esta: la app importa la mitad de
# sus módulos de `../casino-medida/`, y un servidor anclado en `i1/` no podría
# salir de ahí. Por eso la URL lleva `/i1/` al final.
cd "$(dirname "$0")/.." || exit 1

# Se puede forzar el puerto:  ./start.command 8778
# Sirve para saltarse una caché de Safari que se haya quedado pegada, porque
# cada puerto es un origen distinto y estrena caché.
PUERTO="${1:-8778}"

# Si el puerto está ocupado, busca el siguiente libre
while lsof -i :"$PUERTO" >/dev/null 2>&1; do
  PUERTO=$((PUERTO + 1))
done

URL="http://localhost:$PUERTO/i1/"

echo ""
echo "  🎯  Interrogación 1"
echo "  ─────────────────────────────────────────"
echo "  Sirviendo en $URL"
echo "  Deja esta ventana abierta mientras estudias."
echo "  Para parar: Ctrl-C  (o cierra la ventana)"
echo ""

# Abre el navegador un instante después de levantar el servidor
( sleep 1; open "$URL" ) &

# Sin caché. Safari guarda los módulos ES con mucha alegría y, cuando editas un
# fichero, sigue ejecutando el de antes: la app queda a medio camino entre dos
# versiones y los errores no tienen ningún sentido. Con `no-store` cada recarga
# lee del disco, que es lo que quieres mientras el capítulo se está escribiendo.
python3 - "$PUERTO" <<'PY'
import sys, functools, http.server, socketserver

class SinCache(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        # Sin esto el navegador pregunta "¿ha cambiado?" y el servidor contesta
        # 304, así que se sigue ejecutando la copia vieja. Aquí no hay 304: si
        # lo pides, te lo mando entero. (`del` sobre una cabecera ausente no
        # protesta, así que no hace falta comprobar antes.)
        del self.headers['If-Modified-Since']
        del self.headers['If-None-Match']
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, formato, *args):
        # El 304 desaparece con no-store; solo interesa lo que falla y lo nuevo
        sys.stderr.write("  %s\n" % (formato % args))

puerto = int(sys.argv[1])
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(('127.0.0.1', puerto), SinCache) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
PY
