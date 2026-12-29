## Why

Al entrar a la app no hay un gesto corto que marque el día. Una frase al primer ingreso diario da ese momento sin interrumpir el resto de las visitas.

## What Changes

- La primera vez que se entra al shell autenticado en un día local, la app muestra un modal con una frase.
- `localStorage` guarda solo la fecha `YYYY-MM-DD` del último día en que se mostró. Si coincide con hoy, el modal no aparece. No se acumulan registros.
- Un composable pide una frase a uno de dos proveedores externos, elegido al azar, y normaliza la respuesta a `{ text, author }`.
- El modal muestra la frase y, si existe, el autor. Se cierra al hacer clic fuera.
- Si no se obtiene una frase, el modal no se abre y la fecha no se guarda, para poder reintentar más tarde el mismo día.

## Capabilities

### New Capabilities

- `daily-phrase`: Frase diaria al primer ingreso del día: control por fecha en `localStorage`, obtención y normalización de frases, y modal con frase y autor.

### Modified Capabilities

- `global-app-shell`: El shell autenticado monta el modal de la frase diaria. No aparece en login, registro, la card pública ni la sala de ejecución de la reunión.

## Impact

- `mission-log`: shell autenticado, un composable de frases, un modal sobre `ModalBase`, y las utilidades ya existentes de `localStorage` y de fecha.
- Proveedores externos: `https://www.positive-api.online/phrase/esp` y `https://dummyjson.com/quotes/random`. Sin cambio en `logger-brain`, sin tabla nueva y sin dependencia nueva.
