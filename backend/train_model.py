from sklearn.ensemble import RandomForestClassifier
import joblib
import numpy as np

# Les 4 variables explicatives (PIB, Gaz, Pétrole, Militaire)
X = np.array([
    [50, 20, 10, 5], 
    [500, 100, 80, 200], 
    [100, 30, 20, 50]
])

# Les étiquettes de classes correspondantes
y = np.array(['Classe C', 'Classe A', 'Classe B'])

# Initialisation et entraînement du classifieur Forêt Aléatoire
model = RandomForestClassifier()
model.fit(X, y)

# Sauvegarde du modèle sous le nom "model_ennio.pkl"
joblib.dump(model, "model_ennio.pkl")

print("Modèle créé et sauvegardé avec succès sous le nom 'model_ennio.pkl' !")