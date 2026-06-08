# Backend de la app de diseño solar (FastAPI).
# Fase 0: solo el endpoint /api/ping para comprobar que el servidor vive.
# Más adelante (Fase 1+) aquí entra pvlib para las simulaciones.

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Solar Design API")

# CORS: permite que el frontend (en Vercel) pueda llamar a esta API.
# Usamos "*" para empezar fácil; en producción se puede limitar al dominio real.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/ping")
def ping():
    # Respuesta simple para confirmar que el backend funciona.
    return {"status": "ok", "message": "Backend funcionando"}
