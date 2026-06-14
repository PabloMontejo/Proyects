# 🧠 Vault de Trabajo y Productividad

Manual del propio vault. Este es un **vault de Obsidian**: una carpeta de archivos
Markdown (`.md`). Para usarlo, abre **esta carpeta** como vault en Obsidian
(`Abrir carpeta como vault`). Obsidian creará por sí mismo la carpeta `.obsidian`
con la configuración.

> Empieza por **[[🏠 Panel]]**: es tu vista de control diaria.

---

## 🧩 Metodología

El sistema combina cuatro piezas que se complementan:

- **PARA** — organiza *todo* por accionabilidad: **P**royectos, **Á**reas,
  **R**ecursos y **A**rchivo.
- **GTD** — gobierna el flujo de tareas: **capturar → aclarar → organizar →
  reflexionar → ejecutar**. La bandeja `00 - Inbox` es el punto de captura y la
  **revisión semanal** es el hábito que mantiene el sistema vivo.
- **Zettelkasten (ligero)** — para el conocimiento durable del trabajo: notas
  atómicas (una idea cada una), en tus propias palabras y enlazadas entre sí, en
  `05 - Notas Permanentes`.
- **MOCs + Panel central** — *Maps of Content* (`06 - MOCs`) y el `🏠 Panel` son
  los puntos de entrada y la vista de control del vault.

---

## 📁 Qué va en cada carpeta

| Carpeta | Contenido |
|---|---|
| `00 - Inbox` | Captura rápida sin procesar (GTD: capturar). |
| `01 - Proyectos` | Esfuerzos con un resultado concreto y una fecha. |
| `02 - Áreas` | Responsabilidades continuas, sin fecha de fin. |
| `03 - Recursos` | Referencias, material y plantillas de trabajo. |
| `04 - Archivo` | Proyectos y áreas inactivos. |
| `05 - Notas Permanentes` | Conocimiento durable (Zettelkasten). |
| `06 - MOCs` | Índices / mapas de contenido. |
| `07 - Diario/Diarias` | Notas diarias `YYYY-MM-DD`. |
| `07 - Diario/Semanales` | Revisión semanal `YYYY-[W]WW`. |
| `08 - Reuniones` | Notas de reuniones y 1:1. |
| `09 - Personas` | Equipo y stakeholders (CRM ligero). |
| `10 - Decisiones` | Registro de decisiones. |
| `11 - Plantillas` | Plantillas (Templater). |
| `99 - Adjuntos` | Imágenes, PDFs y otros assets. |

**PARA** se mapea sobre las carpetas `01`–`04`. El resto (`05`–`10`) son tipos de
nota especializados que enriquecen el sistema.

---

## 🏷️ Estándar de frontmatter (YAML)

Toda nota empieza con un bloque de **propiedades**. Usa propiedades (`type`,
`status`, `priority`…) para **filtrar con Dataview** y reserva `tags` para temas
libres. `tags`, `aliases` y `cssclasses` son claves **reservadas de Obsidian**:
déjalas siempre en inglés.

```yaml
---
type:        # daily | weekly | permanent | project | area | meeting | person | decision
status:      # ver taxonomía
created:     # YYYY-MM-DD
aliases: []
tags: []
---
```

### Taxonomía de `status`
- **Proyectos:** `active`, `on-hold`, `done`, `archived`
- **Decisiones:** `proposed`, `decided`, `revisited`
- **Notas permanentes:** `seedling` → `budding` → `evergreen`

### `priority` (proyectos)
`low`, `medium`, `high`.

---

## ✍️ Convenciones de nombres

- Notas diarias: `YYYY-MM-DD` (ej. `2026-06-14`)
- Notas semanales: `YYYY-[W]WW` (ej. `2026-W24`)
- Reuniones: `YYYY-MM-DD Tema` (ej. `2026-06-14 Kickoff cliente X`)
- Proyectos, áreas y personas: nombre descriptivo, **sin** caracteres especiales
  (`: / \ # ^ [ ] |`)
- Conecta **siempre** con enlaces internos `[[ ]]`.

---

## ✅ Tareas (plugin Tasks)

Sintaxis inline con metadatos, por ejemplo:

```
- [ ] Enviar informe 📅 2026-06-20 ⏫
```

`📅` fija la fecha de vencimiento y `⏫` la prioridad alta. Convención de etiquetas
en tareas:

- `#next` — próxima acción (la que harás a continuación).
- `#waiting` — en espera de otra persona.
- `#someday` — algún día / quizá.

---

## 🔁 Flujo de uso

### Cada día
1. **Captura** todo lo que aparezca en `00 - Inbox` (no lo proceses todavía).
2. Crea tu **nota diaria** (plantilla *Nota Diaria*) y fija tus **MITs** (lo más
   importante de hoy, máx. 3).
3. Trabaja desde el **[[🏠 Panel]]**: vencidas, hoy y próximos 7 días.
4. Al cerrar el día: deja el **Inbox a cero** y revisa las tareas de mañana.

### Cada semana — Revisión semanal (el hábito clave)
1. **Despejar:** vacía el Inbox y procesa correos, capturas y notas sueltas.
2. **Revisar:** comprueba que cada proyecto activo tiene una **próxima acción**,
   repasa la lista `#waiting`, el calendario y las áreas.
3. **Planificar:** define las **3 prioridades** de la próxima semana.
4. **Reflexionar:** anota logros, bloqueos y aprendizajes.

> Procesar el Inbox = decidir para cada captura: ¿es accionable? Si sí → tarea o
> proyecto (`01`). Si no → referencia (`03`), archivo (`04`) o se descarta.

---

## 🗂️ Notas de ejemplo (ya incluidas)

Para ver el sistema funcionando, el vault trae estas notas enlazadas entre sí:

- Proyecto: [[Migración web corporativa]] (con próxima acción y área asignada).
- Área: [[Marketing]].
- Persona: [[Ana García]].
- Reunión: [[2026-06-12 Kickoff migración web]] (con acciones y enlaces).
- Decisión: [[Elegir CMS para la web]].
- MOC: [[MOC Marketing]].

Puedes borrarlas cuando hayas entendido el patrón.

---

## 🔌 Plugins recomendados

Estas consultas (`tasks`, `dataview`) **no funcionan hasta que instales los
plugins**. Mira la sección de plugins más abajo en la conversación o instala desde
*Ajustes → Plugins de la comunidad*: **Tasks**, **Dataview**, **Templater**,
**Calendar**, **Periodic Notes** y **QuickAdd**.
