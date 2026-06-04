from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import os

# Initialisation de l'application
app = FastAPI(title="API ENNIO SYSTEM")

# Configuration CORS pour autoriser les requêtes du frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Chargement du modèle (vérification de l'existence du fichier)
model_path = "model_ennio.pkl"
if os.path.exists(model_path):
    model = joblib.load(model_path)
else:
    model = None
    print(f"Attention : Le fichier {model_path} est introuvable.")

# Schéma des données d'entrée
class AnalyseInput(BaseModel):
    nom_pays: str
    pib: float
    gaz: float
    petrole: float
    militaire: float

# Route principale d'analyse
@app.post("/analyser/lda", summary="Analyse géopolitique")
async def predict(data: AnalyseInput):
    if model is None:
        raise HTTPException(status_code=500, detail="Modèle non chargé")
    
    try:
        # Préparation des caractéristiques pour le modèle
        features = np.array([[data.pib, data.gaz, data.petrole, data.militaire]])
        prediction = model.predict(features)
        
        # Retourne la classe prédite
        return {"classe": str(prediction[0])}
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur de prédiction : {str(e)}")

# Route de vérification de l'état du serveur
@app.get("/statut")
async def get_statut():
    return {"status": "Opérationnel", "model_loaded": model is not None}