---
title: "Preguntas frecuentes"
description: "Importación, avisos, pagos y cambio de dispositivo"
sidebar:
  order: 11
  label: "Preguntas frecuentes"
---

## No se importan las clases o las notas

Comprueba la sesión en **Ajustes → Cuenta de WHU** y el acceso al sistema académico. Completa el captcha si se solicita. Si hay mantenimiento, espera. Si persiste, cierra sesión y vuelve a entrar.

## Código de pago inválido

Abre otra vez el código de la tarjeta. No uses capturas antiguas. Comprueba la sesión de WHU y la hora del sistema. Prueba la web si se ofrece.

## No aparecen los recordatorios

Permite notificaciones para Luotopia. En Android, activa el canal, las alarmas exactas y revisa el ahorro de batería. Comprueba que el recordatorio está activo y no ha vencido.

## Errores de IA

Revisa dirección, clave, modelo y formato de API en **Ajustes → IA**. Prueba la conexión. No hace falta iniciar sesión en Luotopia. Para dictar, permite el micrófono. Descarga Whisper en Lectura en voz alta para usarlo sin conexión. OpenAI y DashScope en tiempo real necesitan una clave propia o compatible.

## No sé si se completó un pago iniciado con IA

Espera aproximadamente un minuto. Si falta verificar el pedido `{orderNo}`, consulta saldo y pedidos en **Campus → Agua y electricidad** o **Red universitaria → Pago de internet**. Si saliste sin pagar, no se repetirá el aviso y tendrás que iniciar otro pedido para pagar.

> [!WARNING]
> No repitas el pago hasta verificar el resultado. Podrías pagar dos veces.

## El hospital no muestra citas, pagos o facturas

Actualiza los scripts deslizando hacia abajo en **Ajustes → Actualización de scripts** y comprueba la sesión de WHU.

## Faltan datos tras cambiar de dispositivo

El horario, las notas y la agenda son locales. Exporta el horario como JSON e impórtalo en el nuevo dispositivo. Vuelve a importar las notas. La agenda aún no tiene copia fiable en la nube. Usa la misma cuenta de Luotopia para el foro.

## ¿Dónde se envían las contraseñas?

| Cuenta | Destino |
|---|---|
| WHU | Sesión local para la universidad. Luotopia no custodia la contraseña. |
| Luotopia | Solo su servicio de acceso |
| IA | Solo el proveedor elegido |

## Foro y reseñas

Entra en Luotopia y activa el foro en **Ajustes → General → Barra de navegación**. Para reseñas [acredita los cursos realizados](/es/docs/user/scores/). Si cambiaste el servidor, comprueba la conexión en las opciones de desarrollo.

## Biblioteca

En Campus, Préstamos muestra el historial y los vencimientos. Reserva de estudio gestiona los asientos.

## Inicio vacío

Comprueba el [horario](/es/docs/user/timetable/), la [agenda](/es/docs/user/schedule/), el intervalo visible y la transparencia de Inicio. Si hay poco contraste, cambia el fondo.

## No se pueden buscar actualizaciones

Comprueba `www.whu.sb` y pulsa **Ajustes → Acerca de → Buscar actualizaciones**. El indicador aparece a la derecha. Se incluyen betas por defecto. Si las desactivas y solo hay betas, puede fallar la consulta. El origen es el sitio oficial. Para bloqueos en macOS o Windows, revisa la firma y los requisitos de chip en Descargas.

## Instalar con TestFlight

Instala TestFlight desde la App Store y abre la invitación oficial. Sigue la [guía ilustrada](/es/docs/user/testflight/).

## Faltan scripts locales

Desliza hacia abajo en Actualización de scripts para descargar los analizadores de WHU. Si falla, la app conserva los integrados, aunque pueden faltar funciones nuevas. Esto no actualiza el APK.

## No aparece el autobús

La tarjeta y el icono son excluyentes. Cambia la [vista previa de llegadas](/es/docs/user/campus/#autobús) al editar Campus.

## VPN y permisos

| Modo | Alcance |
|---|---|
| Interno | Solo Luotopia, sin permiso adicional |
| Sistema, experimental | Todo el tráfico. Acepta el aviso de Android o instala el perfil en iOS. |

Si caduca la sesión durante la validación por SMS o token, vuelve a conectar para repetirla. La contraseña solo se envía al servidor VPN.
