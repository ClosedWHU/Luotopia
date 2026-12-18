---
title: "Interfaz declarativa (SDUI)"
description: "Del árbol JSON a widgets, catálogo y generación en JS"
sidebar:
  order: 19
  label: "Interfaz declarativa"
---

`lib/core/ui/sdui/` convierte un árbol JSON (spec) en widgets del sistema de diseño. Puede proceder de Dart para tarjetas repetidas, de una configuración remota para cambiar un diseño sin publicar otra versión o de scripts en el sandbox fjs. El renderizador solo conoce el spec y funciona sin complementos.

## Límites

| | Admite | Excluye |
|---|---|---|
| UI | Nodos del catálogo | Widgets arbitrarios |
| Estilo | Tokens como `md`, `primary`, `titleLarge` | Medidas, colores y tamaños literales |
| Interacción | Acción con datos (`{'type':'navigate','route':...}`) | callbacks, closures, Dart |
| Permisos | Ninguno | Red, archivos, navegación y credenciales |

El spec solo contiene datos. Los efectos se expresan mediante acciones con nombre. El anfitrión decide si las ejecuta y cómo mediante `AppSduiActionSink`.

## Documento

```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "Agua y luz" },
  "root": {
    "type": "column",
    "spacing": "md",
    "children": [
      { "type": "text", "value": "{{title}}", "style": "titleLarge" },
      { "type": "dataRow", "$each": "rooms", "title": "{{item.name}}",
        "subtitle": "{{item.balance}} CNY" }
    ]
  }
}
```

- `sdui`: versión exacta obligatoria en el documento.
- `root`: nodo raíz. También se acepta un nodo suelto.
- `data`: datos estáticos de reserva.
- `type` + `children`: estructura del nodo. El prefijo `$` indica control. El resto son propiedades del componente.

## Control y enlaces

| Clave | Efecto |
|---|---|
| `$each` | Repite el nodo por elemento con `item` e `index` |
| `$as` / `$index` | Cambia ambos nombres |
| `$when` | Omite el nodo si es falso |
| `$key` | Conserva la identidad y el estado al reconstruir |
| `$slot` | Selecciona una posición secundaria con nombre |

`{{path}}` interpola texto. `{"$state": "path"}` conserva el tipo para números y booleanos. Orden de búsqueda: variables locales de `$each` → `AppSduiStore` → `data`.

## Catálogo

| Grupo | Componentes |
|---|---|
| Layout | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| Contenido | `text` `icon` `image` `badge` |
| Controles | `button` `iconButton` `chip` `buttonRow` |
| Contenedores y filas | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| Formularios | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| Estado | `loading` `empty` `error` `progress` |

Las fachadas `AppSurfaceCard`, `AppDataRow`, `AppFilledButton`, `AppSkin.button` y otras conservan el aspecto, la respuesta al pulsar y los estados busy/enabled de los tres estilos visuales. `appSduiComponentReference()` genera la referencia de tipos y valores con los mismos descriptores del validador.

`list` / `grid` con `items` cargan la plantilla bajo demanda. `$each` expande todo de una vez y sirve para colecciones cortas.

## Formularios

Los campos con `name` leen y escriben directamente en `AppSduiStore`. La notificación reconstruye el árbol y actualiza `{{path}}` en el mismo fotograma sin volver a llamar al productor. `form` + `submitButton` usan la validación de `Form` de Flutter y envían una copia del estado en `values`.

## Acciones

```json
{ "type": "button", "label": "Pagar",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

- `set`, `merge`, `reset` solo modifican el estado interno.
- Las demás acciones van a `AppSduiActionSink`. El anfitrión navega con `pushGuarded` / `goGuarded`. Sin receptor, las acciones externas no tienen efecto en la vista previa.
- `action` admite una lista limitada que se ejecuta en orden. Cada componente añade el dato recién generado: `selected` (chip), `value` (campo), `values` (envío).

## Imágenes

Por defecto solo se permiten recursos incluidos con prefijo autorizado y sin `..`. Para imágenes externas activa `AppSduiImagePolicy(allowNetwork: true)`. Solo se permite HTTPS. Restringe CDN con `networkValidator`. El rechazo genera un aviso y muestra un icono de reserva.

## Errores

`AppSduiLimits`: profundidad 32, 4096 nodos, 512 hijos por nodo, 8192 caracteres por texto, spec de 1 MB, script de 512 KB, 512 repeticiones de `$each` y 2000 elementos por lista.

| Problema | Respuesta |
|---|---|
| Versión errónea, falta `type`, exceso de límites o datos ajenos a JSON | Rechazo total y lista de errores. `AppSduiDocument` muestra `fallback`. |
| Componente desconocido | Avisar y omitir o sustituir ese nodo |
| Propiedad no declarada, tipo o token incorrecto | Avisar y usar el valor de reserva |
| Ruta sin resolver | Texto vacío. `$each` avisa y omite |

Conecta `onIssue` durante el desarrollo del productor. Es opcional en producción. Los códigos de `AppSduiIssueCodes` son estables. `AppSduiView.validate` comprueba todo el árbol una vez al montar. Desactívalo para recibir solo errores de renderizado.

## Productores JS

`core/scripting/sdui_js_prelude.dart` ofrece el módulo ES `luotopia:sdui`.

```js
import { spec, column, text, card, dataRow, each } from 'luotopia:sdui';

export function render(input) {
  return spec(column({ spacing: 'md' },
    text(input.title, { style: 'titleLarge' }),
    card({ padding: 'base' },
      dataRow({ ...each('rooms'), title: '{{item.name}}' }),
    ),
  ));
}
```

`AppSduiJsRenderer` produce `AppSduiSpec`. Como los scripts de actualización y del agente, usa `JsBuiltinOptions.none()` (sin fetch, fs ni timers), `initWithoutBridge()` (sin puente Dart), 32 MB de memoria, pila de 512 KB, motor nuevo por llamada y tiempo límite estricto.

`render(input)` es pura. Solo calcula el diseño con los datos recibidos. El acceso a red o credenciales requiere otro puente autorizado por separado.

`AppSduiJsFailure` distingue motor no disponible o tiempo agotado (usar reserva), error del script (devolver detalles al autor) y spec rechazado (el script funcionó, pero su salida es incompatible).

## Añadir componentes

1. Registra el constructor y el descriptor de tipos, número de hijos y campos obligatorios en `app_sdui_components_*.dart`.
2. Para JS añade un constructor al preámbulo. `sdui_js_prelude_test.dart` detecta diferencias.
3. Registra componentes de negocio en el módulo y combina catálogos con `merge`. Deja `core/ui` para componentes genéricos.

[Catálogo del campus](/es/docs/client/campus-sub-apps/) · [Actualizaciones](/es/docs/client/updates/) · [Componentes](/es/docs/client/components/) · [Configuración remota](/es/docs/client/cloud-control/)
