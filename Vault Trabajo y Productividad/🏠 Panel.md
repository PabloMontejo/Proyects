---
type: dashboard
tags: []
---
# 🏠 Panel de trabajo

## 🔥 Vencidas
```tasks
not done
due before today
sort by due
```

## ☀️ Para hoy
```tasks
not done
due today
```

## 📆 Próximos 7 días
```tasks
not done
due after today
due before in 1 week
sort by due
```

## ⏳ En espera
```tasks
not done
tags include #waiting
```

## 📌 Proyectos activos
```dataview
TABLE status, priority, deadline AS "Fecha límite"
WHERE type = "project" AND status = "active"
SORT priority DESC, deadline ASC
```

## 🗣️ Acciones abiertas de reuniones
```dataview
TASK FROM "08 - Reuniones" WHERE !completed
```

## 📥 Inbox por procesar
```dataview
LIST FROM "00 - Inbox"
```
