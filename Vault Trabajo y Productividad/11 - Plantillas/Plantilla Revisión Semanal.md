---
type: weekly
created: <% tp.date.now("YYYY-MM-DD") %>
tags: []
---
# Revisión semanal <% tp.date.now("YYYY-[W]WW") %>

## 🧹 Despejar
- [ ] Vaciar el Inbox (`00 - Inbox` a cero)
- [ ] Procesar correos, capturas y notas sueltas

## 🔎 Revisar
- [ ] Cada proyecto activo tiene una próxima acción definida
- [ ] Revisar lista en espera (`#waiting`)
- [ ] Revisar calendario (semana pasada y próxima)
- [ ] Revisar áreas y objetivos

## 🎯 Planificar las 3 prioridades de la próxima semana
- [ ] 
- [ ] 
- [ ] 

## 📊 Reflexión
### ✅ Logros

### 🧱 Bloqueos y aprendizajes

## 📌 Proyectos activos
```dataview
TABLE status, priority, deadline AS "Fecha límite"
WHERE type = "project" AND status = "active"
SORT priority DESC, deadline ASC
```
