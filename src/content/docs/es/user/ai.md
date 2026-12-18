---
title: "IA"
description: "Configurar modelos y conversaciones"
sidebar:
  order: 8
  label: "IA"
---

La pestaña **IA** usa tu modelo y tu clave. No requiere cuenta de Luotopia.

## Configuración

En **Ajustes → IA**, completa estos campos y pulsa **Probar conexión** y **Guardar**.

| Opción | Uso |
|---|---|
| Proveedor | Predefinido o personalizado |
| Formato de API | El del proveedor personalizado |
| Dirección | URL base del proveedor |
| Clave | Se guarda localmente. Protégela. |
| Modelo | Escríbelo o descarga la lista y elige uno |
| Instrucciones del sistema | Opcionales, en Parámetros del modelo |
| Asistentes, habilidades y MCP | Configura asistentes, activa habilidades y añade servicios |
| Acceso web | Activo inicialmente. Al desactivarlo desaparecen herramientas como la búsqueda. El texto web queda en el espacio local como contenido no fiable, fuera del chat. |
| Búsqueda | tinyfish integrado. bocha, brave y tavily requieren clave propia. |

## Conversaciones

Escribe en el cuadro de texto. Arriba puedes crear, cambiar, renombrar, fijar o borrar conversaciones. Se recuperan del almacenamiento local. El menú superior derecho permite comprimir el contexto, generar imágenes y leer en voz alta.

Junto al envío están el modelo, los adjuntos y el micrófono. Despliega los controles avanzados para cambiar automatización, asistente, habilidades o MCP en las solicitudes siguientes. Las imágenes, los archivos y las herramientas disponibles dependen del modelo.

Las consultas de notas o saldo suelen ejecutarse directamente. Crear reservas o eventos requiere confirmación. Cada operación monetaria se confirma por separado. Si se pide, inicia sesión o verifica tu identidad. La tarjeta de resultado abre el servicio correspondiente.

## Pagos con ayuda de la IA

1. Pide el saldo de agua, electricidad o internet y la creación de un pedido. Elige el medio de pago en la tarjeta de confirmación.
2. Se abrirá Anxinfu de WHU para suministros o Alipay, WeChat Pay o UnionPay para internet.
3. **Tú completas el pago** en la pasarela. La IA no cobra automáticamente.

> [!IMPORTANT]
> Si un lote contiene pagos, revisa y confirma cada pedido por separado.

Si sales sin pagar, se considera impagado y no volverá a aparecer el aviso. Inicia otro pedido solo si procede. La verificación puede tardar un minuto. Si el pago sigue sin verificar, consulta el pedido `{orderNo}` y el saldo antes de repetirlo. Consulta [Preguntas frecuentes](/es/docs/user/faq/).

## Voz

En el menú superior derecho de **IA → Lectura en voz alta**, elige reconocimiento del sistema (speech_to_text), stts, Whisper sin conexión (descarga el modelo), OpenAI o DashScope en tiempo real. DashScope requiere clave y puede reutilizar la del proveedor compatible si dejas el campo vacío. Para leer, elige Edge en línea o stts del sistema. Permite el micrófono para dictar.

## Diagnóstico

Comprueba URL, clave, modelo y conexión al proveedor. Consulta su factura para uso y cargos. Muestra u oculta IA en **Ajustes → General → Barra de navegación**.
