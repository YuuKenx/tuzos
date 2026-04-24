export const MESSAGES = {
  bienvenida: `¡Hola! Bienvenid@ al asistente de *Tuzos Carmen* ⚽

¿En qué puedo ayudarte hoy?

1️⃣ Inscripción
2️⃣ Visoria oficial
3️⃣ Información general

Responde con el número de tu opción o escríbela directamente.`,

  pedirNombre: (interes: string) =>
    `¡Perfecto! Para tu solicitud de *${interes}* necesito algunos datos.\n\n¿Cuál es tu nombre completo?`,

  pedirNombreHijo: (nombrePadre: string) =>
    `¡Mucho gusto, ${nombrePadre}! ¿Cuál es el nombre de tu hijo o hija?`,

  pedirEdad: (nombreHijo: string) =>
    `¿Cuántos años tiene ${nombreHijo}? (escribe solo el número, ejemplo: 10)`,

  edadInvalida: `Por favor escribe solo el número de años de tu hijo/a.\nEjemplo: *10*`,

  edadFueraRango: (nombreHijo: string, edad: number) =>
    `Hmm, ${nombreHijo} tiene ${edad} años. Nuestras categorías son para jugadores de *4 a 18 años*.\n\n¿Tienes alguna duda? Llámanos al *+52 938 123 4567* y con gusto te atendemos. ⚽\n\nEscribe *cancelar* para reiniciar.`,

  confirmacion: (data: {
    nombre: string
    nombreHijo: string
    edad: number
    categoria: string
    interes: string
  }) =>
    `✅ *¡Listo, ${data.nombre}!*

Resumen de tu solicitud:
👤 Padre/Madre: ${data.nombre}
⚽ Jugador: ${data.nombreHijo}
📅 Edad: ${data.edad} años
🏷 Categoría: ${data.categoria}
📋 Interés: ${data.interes}

Un asesor de *Tuzos Carmen* se pondrá en contacto contigo en las próximas horas. ¡Nos vemos en la cancha! 🏆

Si tienes otra consulta escribe *hola* para empezar de nuevo.`,

  infoGeneral: `⚽ *Tuzos Carmen*
Academia Oficial Tuzos del Pachuca

📍 Ciudad del Carmen, Campeche
📞 +52 938 123 4567
🕐 Lun-Sáb: 7:00 - 19:00 hrs

Formamos jugadores desde los 4 hasta los 18 años con metodología oficial Tuzos del Pachuca.

¿Te interesa?
1️⃣ Inscripción
2️⃣ Visoria`,

  precio: `💰 *Costos Tuzos Carmen*

• Inscripción: consultar al asesor
• Mensualidad: consultar al asesor
• Incluye: uniformes, entrenamientos y torneos

Para más información llámanos al *+52 938 123 4567* o escribe *inscripción* para iniciar tu registro.`,

  horario: `🕐 *Horarios de Entrenamiento*

• Lunes a Viernes: 7:00–9:00 hrs y 16:00–19:00 hrs
• Sábados: 8:00–12:00 hrs
• Domingos: Descanso

📍 Campo Tuzos Carmen, Ciudad del Carmen, Campeche`,

  ubicacion: `📍 *Ubicación Tuzos Carmen*

Ciudad del Carmen, Campeche

¿Necesitas más información?
Llámanos: *+52 938 123 4567*
O escribe *inscripción* o *visoria* para iniciar tu solicitud.`,

  noEntiendo: `No entendí tu mensaje. 😅

¿En qué puedo ayudarte?
1️⃣ Inscripción
2️⃣ Visoria
3️⃣ Información general

O escribe *cancelar* para reiniciar.`,

  cancelado: `Ok, reiniciando... 🔄

¡Hola! Bienvenid@ al asistente de *Tuzos Carmen* ⚽

¿En qué puedo ayudarte?
1️⃣ Inscripción
2️⃣ Visoria oficial
3️⃣ Información general`,
}
