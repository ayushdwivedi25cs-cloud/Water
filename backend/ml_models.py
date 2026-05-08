import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
from typing import Dict, List, Tuple
from datetime import datetime, timedelta
import json

class PollutionPredictionModel:
    """Machine learning model for pollution prediction"""
    
    def __init__(self):
        self.model = RandomForestRegressor(
            n_estimators=100,
            max_depth=15,
            random_state=42
        )
        self.scaler = StandardScaler()
        self.feature_names = [
            'rainfall', 'temperature', 'ph', 'dissolved_oxygen',
            'sewage_activity', 'industrial_discharge', 'population_density'
        ]
    
    def prepare_data(self, measurements: List[Dict]) -> Tuple[np.ndarray, np.ndarray]:
        """Prepare data for training"""
        df = pd.DataFrame(measurements)
        X = df[self.feature_names].values
        y = df['pollution_level'].values
        
        X_scaled = self.scaler.fit_transform(X)
        return X_scaled, y
    
    def predict(self, features: Dict) -> Tuple[float, float]:
        """
        Predict pollution level
        Returns: (predicted_value, confidence_score)
        """
        feature_vector = np.array([
            features.get('rainfall', 0),
            features.get('temperature', 20),
            features.get('ph', 7),
            features.get('dissolved_oxygen', 8),
            features.get('sewage_activity', 0),
            features.get('industrial_discharge', 0),
            features.get('population_density', 0),
        ]).reshape(1, -1)
        
        X_scaled = self.scaler.transform(feature_vector)
        prediction = self.model.predict(X_scaled)[0]
        confidence = 0.85  # Placeholder confidence score
        
        return float(np.clip(prediction, 0, 100)), float(confidence)
    
    def predict_time_series(self, historical_data: List[Dict], days: int = 7) -> List[Dict]:
        """Predict pollution levels for next N days"""
        predictions = []
        
        for day in range(days):
            forecast_date = datetime.utcnow() + timedelta(days=day+1)
            # Simple trend-based prediction
            predicted_value = np.mean([m.get('pollution_level', 50) for m in historical_data]) + (day * 2)
            predicted_value = float(np.clip(predicted_value, 0, 100))
            
            predictions.append({
                'date': forecast_date,
                'predicted_pollution': predicted_value,
                'confidence': 0.85 - (day * 0.05),
                'risk_level': self._get_risk_level(predicted_value)
            })
        
        return predictions
    
    @staticmethod
    def _get_risk_level(pollution_value: float) -> str:
        """Determine risk level based on pollution value"""
        if pollution_value >= 80:
            return 'critical'
        elif pollution_value >= 60:
            return 'high'
        elif pollution_value >= 40:
            return 'medium'
        else:
            return 'low'

class CorrelationAnalyzer:
    """Analyze correlations between environmental factors"""
    
    @staticmethod
    def analyze(measurements: List[Dict]) -> Dict:
        """Analyze correlations in measurement data"""
        df = pd.DataFrame(measurements)
        
        correlation_matrix = df[['pollution_level', 'rainfall', 'temperature', 
                                'sewage_activity', 'industrial_discharge']].corr()
        
        # Get top correlations with pollution
        pollution_corr = correlation_matrix['pollution_level'].sort_values(ascending=False)
        
        return {
            'correlation_matrix': correlation_matrix.to_dict(),
            'top_factors': pollution_corr.to_dict(),
            'strongest_correlation': {
                'factor': pollution_corr.index[1],  # Skip self-correlation
                'coefficient': float(pollution_corr.iloc[1])
            }
        }

class AnomalyDetector:
    """Detect anomalies in environmental data"""
    
    @staticmethod
    def detect_anomalies(measurements: List[Dict], window_size: int = 7) -> List[Dict]:
        """Detect anomalies using statistical methods"""
        df = pd.DataFrame(measurements)
        anomalies = []
        
        for column in ['pollution_level', 'ph', 'dissolved_oxygen']:
            if column in df.columns:
                mean = df[column].mean()
                std = df[column].std()
                threshold = 2.5  # 2.5 standard deviations
                
                outliers = df[np.abs(df[column] - mean) > threshold * std]
                
                for idx, row in outliers.iterrows():
                    anomalies.append({
                        'metric': column,
                        'value': float(row[column]),
                        'normal_range': (float(mean - threshold * std), float(mean + threshold * std)),
                        'severity': 'high' if abs(row[column] - mean) > threshold * std * 1.5 else 'medium'
                    })
        
        return anomalies

class HealthScoreCalculator:
    """Calculate overall lake health score"""
    
    @staticmethod
    def calculate_score(measurements: Dict) -> Tuple[float, Dict]:
        """
        Calculate health score
        Returns: (overall_score, component_scores)
        """
        weights = {
            'water_quality': 0.3,
            'pollution': 0.3,
            'oxygen': 0.2,
            'ph_balance': 0.2
        }
        
        # Calculate component scores (0-100)
        water_quality_score = max(0, 100 - measurements.get('pollution_level', 0))
        pollution_score = 100 - measurements.get('pollution_level', 0)
        oxygen_score = min(100, measurements.get('dissolved_oxygen', 0) * 10)
        ph_score = 100 - abs(measurements.get('ph', 7) - 7) * 14.3
        
        # Weighted average
        overall_score = (
            water_quality_score * weights['water_quality'] +
            pollution_score * weights['pollution'] +
            oxygen_score * weights['oxygen'] +
            ph_score * weights['ph_balance']
        )
        
        return float(np.clip(overall_score, 0, 100)), {
            'water_quality': float(water_quality_score),
            'pollution': float(pollution_score),
            'oxygen': float(oxygen_score),
            'ph_balance': float(ph_score)
        }
