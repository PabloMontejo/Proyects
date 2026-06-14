---
type: area
status: active
created: <% tp.date.now("YYYY-MM-DD") %>
tags: []
---
# <% tp.file.title %>

## Estándar de calidad
(¿Cómo se ve "bien" en esta área?)

## Objetivos / OKRs
- 

## Proyectos activos
```dataview
TABLE status, deadline
WHERE type = "project" AND area = this.file.link AND status = "active"
```

## Recursos
