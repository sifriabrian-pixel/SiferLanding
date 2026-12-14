/** Preguntas frecuentes (se usan en la página y en el schema FAQPage). */

// REVISAR con Brian: FAQ 4 y 5 describen cómo se comporta el agente; confirmar que el agente
// se presenta como asistente y que deriva cuando falta un dato.
// PENDIENTE: Brian confirma el plazo de implementación (FAQ 10).

export const FAQ = [
  {
    pregunta: "¿Tengo que cambiar de CRM?",
    respuesta: "No. Si usas Tokko Broker, Sifer toma los leads nuevos y deja la visita y una nota en la ficha.",
  },
  {
    pregunta: "¿Cómo le llegan a Sifer los leads de los portales?",
    respuesta:
      "Por Tokko o reenviando los emails de aviso de cada portal a una casilla que te damos. Los avisos con botón de WhatsApp apuntan a la línea del agente.",
  },
  {
    pregunta: "¿El agente le escribe primero al lead?",
    respuesta:
      "Sí, con un mensaje aprobado por WhatsApp que responde a su consulta concreta. Si el número no tiene WhatsApp, le escribe por email.",
  },
  {
    pregunta: "¿El lead se da cuenta de que habla con una IA?",
    respuesta:
      "El agente se presenta con nombre, en el tono de tu oficina, y avisa que es un asistente. Cuando el lead quiere hablar con una persona, lo pasa a un asesor.",
  },
  {
    pregunta: "¿Y si la IA inventa un precio o un dato?",
    respuesta: "Responde con la ficha real de la propiedad en Tokko. Si un dato no está en la ficha, no lo inventa: se lo pasa al asesor.",
  },
  {
    pregunta: "¿Y si el lead manda un audio?",
    respuesta:
      "Nuestro agente entiende mensajes de voz. Si alguien que busca una propiedad manda un audio largo contando lo que necesita (zona, presupuesto, plazo), lo entiende y le responde al instante con la ficha real, igual que si lo hubiera escrito.",
  },
  {
    pregunta: "¿Reemplaza a mis asesores?",
    respuesta: "No. Contesta, califica y agenda. La visita y el cierre son del asesor.",
  },
  {
    pregunta: "¿Qué pasa con los chats personales de mis asesores?",
    respuesta: "No se ven ni se guardan. Sifer solo ve los contactos que entraron como lead.",
  },
  {
    pregunta: "¿Funciona para franquicias como RE/MAX, Keller Williams o Century 21?",
    respuesta:
      "Sí. El Plan Equipo IA está pensado para equipos donde cada asesor trabaja su propia cartera: cada uno tiene su agente y la oficina ve todo.",
  },
  {
    pregunta: "¿Puedo escribirle a mi base de contactos vieja?",
    respuesta:
      "Sí, con campañas de reactivación por WhatsApp. Se envían de a poco, por segmentos y con opción de baja, para cuidar tu número. Se cobran por envío.",
  },
  {
    pregunta: "¿Cuánto tarda la implementación?",
    respuesta: "Entre 7 y 14 días hábiles.",
  },
  {
    pregunta: "¿Hay permanencia?",
    respuesta: "No. El contrato es mensual.",
  },
  {
    pregunta: "¿Qué pasa con los datos de mis leads?",
    respuesta: "Son de tu inmobiliaria. Se usan solo para atenderlos y se borran a pedido.",
  },
  {
    pregunta: "¿En qué países trabajan?",
    respuesta: "Argentina, Paraguay, México y el resto de LATAM.",
  },
];
