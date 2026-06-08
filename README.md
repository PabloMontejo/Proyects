# Diseño Solar ☀️

App web personal para diseñar y evaluar proyectos solares fotovoltaicos.
Las estimaciones de energía usan **pvlib** (motor estándar de la industria, de Sandia/NREL).

- **Frontend:** React + Vite + TypeScript + Tailwind (carpeta `/frontend`) → se despliega en **Vercel**.
- **Backend:** Python + FastAPI + pvlib + SQLite (carpeta `/backend`) → se despliega en **Render**.

---

## Estructura

```
/frontend   -> app React (lo que ves en el navegador)
/backend    -> API FastAPI + pvlib + SQLite (los cálculos)
render.yaml -> configuración del backend en Render
```

---

## Cómo desplegar (resumen)

### 1) Backend en Render

1. Entra en https://render.com e inicia sesión con GitHub.
2. **New + → Blueprint** y elige este repositorio. Render detecta `render.yaml` solo.
3. En las variables de entorno pega tu `NREL_API_KEY` y `NREL_EMAIL` (clave gratis: https://developer.nrel.gov/signup/).
4. Cuando termine, copia la URL del backend (algo como `https://solar-design-api.onrender.com`).

### 2) Frontend en Vercel

1. Entra en https://vercel.com e inicia sesión con GitHub.
2. **Add New → Project** y elige este repositorio.
3. En **Root Directory** selecciona `frontend`.
4. En **Environment Variables** añade:
   - `VITE_API_URL` = la URL del backend de Render (paso anterior).
5. **Deploy**. Al terminar, abre la URL que te da Vercel: deberías ver **✅ OK**.

---

## Dónde va la NREL_API_KEY

- En **local**: copia `backend/.env.example` a `backend/.env` y pega la clave.
- En **producción**: se pega en el panel de **Render** (variables de entorno). Nunca se sube al repo.

---

## Cómo correr en local (opcional)

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env         # apunta VITE_API_URL a http://localhost:8000
npm run dev
```
