from backend.app.db.database import SessionLocal
from backend.app.db.models import GeopoliticalData

def initialiser_donnees():
    db = SessionLocal()
    # Vérification si des données existent déjà pour éviter les doublons
    if db.query(GeopoliticalData).first():
        print("La base de données contient déjà des données. Initialisation annulée.")
        db.close()
        return

    # Données d'exemple pour l'analyse
    echantillon_donnees = [
        GeopoliticalData(country_name="Pays_A", energy_dependency=0.8, military_power_index=0.5, gdp_growth=2.5, geopolitical_risk_score=0.3),
        GeopoliticalData(country_name="Pays_B", energy_dependency=0.2, military_power_index=0.9, gdp_growth=4.0, geopolitical_risk_score=0.1),
        GeopoliticalData(country_name="Pays_C", energy_dependency=0.5, military_power_index=0.4, gdp_growth=1.2, geopolitical_risk_score=0.7),
    ]
    
    db.add_all(echantillon_donnees)
    db.commit()
    db.close()
    print("Base de données initialisée avec succès avec 3 enregistrements !")

if __name__ == "__main__":
    initialiser_donnees()