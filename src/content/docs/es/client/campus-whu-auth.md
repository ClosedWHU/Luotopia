---
title: "Autenticación académica en Campus"
description: "Integración de whu_auth para consultas y operaciones"
sidebar:
  order: 11
  label: "Acceso académico"
---

## Arquitectura

El cliente combina MVVM ligero con módulos por función. En `lib/features/pages/campus/`, las páginas y ViewModel controlan interacción y estado. El dominio define modelos y reglas. La capa de datos gestiona solicitudes, análisis y servicios externos. Las funciones propias de un servicio permanecen allí, como `sub_apps/timetable/course_import/`.

## Reutilizar la sesión

`lib/features/whu_auth/` encapsula el acceso CAS, la WebView, las cookies, las redirecciones y la renovación. No dupliques esta lógica.

1. La persona entra en Cuenta de WHU mediante el acceso unificado de la WebView integrada.
2. La app guarda la cookie de CAS y puede obtener una sesión académica.
3. La página comprueba la autenticación. Si falta, ofrece abrir Cuenta de WHU. Si está activa, solicita una sesión autorizada a la pasarela y la pasa al servicio de datos. **Cierra siempre la sesión al terminar**. El servicio trabaja sin contexto visual.

## Servicios de consulta

Recuperan datos y pueden guardarlos localmente sin modificar el estado remoto.

- Notas comprueba el acceso, obtiene la sesión, consulta el servicio y convierte la respuesta en modelos de pantalla.
- Horario obtiene las clases personales y crea horarios y actividades locales para Inicio y listas.

Aulas libres, horario general y materiales siguen este modelo si no escriben datos. Campus solo abre la página. Esta muestra falta de sesión, carga, error, vacío o éxito. El servicio construye solicitudes y procesa la respuesta. Guarda los modelos específicos dentro del módulo y mueve a `shared` solo los reutilizados entre módulos.

## Servicios interactivos

Las reservas de estudio o deporte, los códigos de pago y las renovaciones de préstamos en `sub_apps/library` requieren tratar explícitamente el estado remoto.

- Muestra el estado y las consecuencias de reservar, cancelar, renovar o pagar. Solicita confirmación o usa una acción inequívoca.
- Separa los métodos de consulta y envío. Bloquea el botón durante la solicitud e indica el progreso.
- Tras enviar, consulta el estado remoto. No guardes un éxito definitivo sin confirmación. Explica el error y permite reintentar o volver a un estado seguro.

El ViewModel distingue carga inicial, disponibilidad, envío, actualización tras éxito, fallo del envío y sesión caducada.

## Añadir un servicio

Decide si necesita CAS o autorización académica. Registra icono y ruta, diseña el modelo mínimo y crea el servicio de datos si procede. Desde la página o ViewModel pide la sesión a la pasarela, llama al servicio y cubre todos los estados. Comprueba primero si puedes reutilizar la autenticación existente, otros servicios o el importador.

## Errores y revisión

Si falta acceso, ofrece iniciar sesión. Si caduca la cookie o falla la autorización, ofrece repetir o entrar de nuevo. Distingue errores HTTP de respuestas inesperadas, como páginas de acceso, páginas de error o campos modificados. No ocultes errores ni muestres cookies o secretos en registros o pantallas.

Un marcador de desarrollo solo sirve antes de conectar datos reales. Entrega icono, ruta, página, servicio, modelo y estados juntos. Comprueba MVVM, reutilización de la pasarela, cierre de sesiones, privacidad y separación de la lógica de negocio y de tokens.
