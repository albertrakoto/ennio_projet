from fastapi import FastAPI
from backend.models import initialiser_base_de_donnees, ajouter_analyse
import datetime

app = FastAPI()

# Appel de la fonction lors du démarrage du serveur
@app.on_event("startup")
def demarrage_serveur():
    initialiser_base_de_donnees()

@app.post("/predict")
def predire_puissance(donnees: dict):
    # Logique LDA (modèle prédictif)
    resultat = "Puissance Élevée" 
    
    # Enregistrement des données dans la base
    ajouter_analyse(
        donnees['nom_pays'], 
        donnees['pib'], 
        donnees['gaz'], 
        donnees['petrole'], 
        donnees['militaire'], 
        resultat, 
        str(datetime.datetime.now())
    )
    
    return {"classe_strategique": resultat}