import pandas as pd
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sqlalchemy.orm import Session
from backend.app.db.models import GeopoliticalData, LDAAnalysisResult

def run_lda_analysis(db: Session, nouvelles_donnees: dict):
    # 1. Récupération des données d'entraînement
    data_brutes = db.query(GeopoliticalData).all()
    
    if len(data_brutes) < 3:
        return None

    # Transformation en DataFrame
    # Attention : Assurez-vous que les colonnes correspondent à votre modèle
    df = pd.DataFrame([{
        "pib": d.gdp_growth,
        "gaz": d.gas_production,      # Remplacez par vos vrais noms d'attributs
        "petrole": d.oil_production,  # Remplacez par vos vrais noms d'attributs
        "militaire": d.military_power_index,
        "strategie": d.geopolitical_risk_score 
    } for d in data_brutes])
    
    # 2. Préparation et entraînement
    # Utilisation des mêmes colonnes pour l'entraînement et la prédiction
    features = ["pib", "gaz", "petrole", "militaire"]
    X = df[features]
    y = df["strategie"].apply(lambda x: "Stable" if x < 0.5 else "Instable")
    
    lda = LinearDiscriminantAnalysis()
    lda.fit(X, y)
    
    # 3. Prédiction (Correction : alignement des colonnes)
    # Transformation du dictionnaire en DataFrame avec les mêmes noms de colonnes
    input_df = pd.DataFrame([nouvelles_donnees])[features]
    
    prediction = lda.predict(input_df)
    probabilite = lda.predict_proba(input_df).max()
    
    # 4. Enregistrement
    nouveau_resultat = LDAAnalysisResult(
        analysis_name=f"Analyse pour {nouvelles_donnees.get('nom_pays', 'Inconnu')}",
        predicted_strategy=str(prediction[0]),
        confidence_score=float(probabilite),
        parameters_used=str(nouvelles_donnees)
    )
    
    db.add(nouveau_resultat)
    db.commit()
    db.refresh(nouveau_resultat)
    
    return nouveau_resultat