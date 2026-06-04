import numpy as np
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis

class LDAEngine:
    def __init__(self):
        self.model = LinearDiscriminantAnalysis()
        self.is_trained = False

    def train(self, X, y):
        """Entraîne le modèle avec des données dynamiques."""
        self.model.fit(X, y)
        self.is_trained = True

    def predict_strategy(self, data):
        """Prédit la stratégie basée sur les nouvelles données."""
        if not self.is_trained:
            raise ValueError("Le modèle doit être entraîné avant la prédiction.")
        
        prediction = self.model.predict([data])
        # Mapping des classes (1 -> Optimal, 2 -> Risqué)
        return "Optimal" if prediction[0] == 1 else "Risqué"