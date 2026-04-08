# Reglas del Proyecto

- Priorizar el uso de Server Actions y consumirlas desde Server Components.
- Si una Server Action debe llamarse desde un Client Component, envolverla en una función que use `useTransition`.
- No añadir comentarios en el código.
- Usar nombres claros de variables en inglés.
- Exportar componentes como constantes, no como `default`.
- Mantener los componentes pequeños y enfocados en una sola responsabilidad.
- Evitar `any`; tipar explícitamente props, respuestas y estados.
- Validar entradas de usuario en el servidor antes de ejecutar lógica de negocio.
- Manejar estados de carga y error en la UI.
- Reutilizar componentes y utilidades en lugar de duplicar lógica.
- Mantener la estructura de carpetas consistente y evitar imports relativos profundos.
- Evitar lógica de datos en Client Components si puede resolverse en el servidor.
- Preferir funciones puras y evitar efectos secundarios innecesarios.
- Mantener las dependencias actualizadas y evitar librerías sin uso.
- Escribir tests para lógica crítica cuando aplique.
- Atomizar componentes y separar lógica de la visual.
