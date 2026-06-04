from sqlalchemy.orm import declarative_base
from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

Base = declarative_base()

class GeopoliticalData(Base):
    __tablename__ = "geopolitical_data"
    id = Column(Integer, primary_key=True, index=True)
    country_name = Column(String, index=True)
    energy_dependency = Column(Float)
    military_power_index = Column(Float)
    gdp_growth = Column(Float)
    geopolitical_risk_score = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class LDAAnalysisResult(Base):
    __tablename__ = "lda_analysis_results"
    id = Column(Integer, primary_key=True, index=True)
    analysis_name = Column(String)
    predicted_strategy = Column(String)
    confidence_score = Column(Float)
    parameters_used = Column(String)
    executed_at = Column(DateTime(timezone=True), server_default=func.now())
