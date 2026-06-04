from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from backend.app.db.database import get_db, initialiser_base_de_donnees
from backend.app.analysis.lda_model import run_lda_analysis
from pydantic import BaseModel

# Initialisation
initialiser_base_de_donnees()
app = FastAPI(title="API ENNIO SYSTEM")

# CORS : Configuration nécessaire pour permettre la communication entre React et FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class DonneesAnalyse(BaseModel):
    nom_pays: str
    pib: float
    gaz: float
    petrole: float
    militaire: float

@app.on_event("startup")
def demarrage():
    initialiser_base_de_donnees()

@app.post("/analyser/lda", summary="Exécuter l'analyse")
def effectuer_analyse(donnees: DonneesAnalyse, db: Session = Depends(get_db)):
    try:
        # Transformation des données Pydantic en dictionnaire pour le service
        resultat = run_lda_analysis(db, donnees.dict())
        
        if not resultat:
            raise HTTPException(status_code=404, detail="Analyse non concluante : données insuffisantes.")
            
        return {
            "statut": "Succès",
            "strategie_predite": resultat.predicted_strategy,
            "score_confiance": resultat.confidence_score
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur interne : {str(e)}")