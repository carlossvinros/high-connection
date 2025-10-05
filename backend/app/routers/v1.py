from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional, Literal

router = APIRouter()

class Exoplanet(BaseModel):
    id: str
    name: str
    koi_disposition: Literal['CONFIRMED','CANDIDATE','FALSE POSITIVE']
    koi_period: Optional[float] = None
    koi_duration: Optional[float] = None
    koi_depth: Optional[float] = None
    koi_model_snr: Optional[float] = None
    koi_impact: Optional[float] = None
    koi_time0bk: Optional[float] = None
    isInHabitableZone: Optional[bool] = None
    temperature: Optional[float] = None
    diameter: Optional[float] = None

MOCK: List[Exoplanet] = [
    Exoplanet(id="koi-1", name="Kepler-1b", koi_disposition="CONFIRMED", koi_period=2.5, koi_model_snr=15.2, koi_impact=0.2, koi_time0bk=134.5, isInHabitableZone=False, temperature=1200, diameter=14000),
    Exoplanet(id="koi-2", name="Kepler-2c", koi_disposition="CANDIDATE", koi_period=11.3, koi_model_snr=8.7, koi_impact=0.6, koi_time0bk=200.0, isInHabitableZone=True, temperature=290, diameter=12742),
    Exoplanet(id="koi-3", name="Kepler-3d", koi_disposition="FALSE POSITIVE", koi_period=5.7, koi_model_snr=3.4, koi_impact=0.9, koi_time0bk=98.2, isInHabitableZone=False, temperature=450, diameter=50000),
]

@router.get("/health")
def health():
    return {"status": "healthy"}

@router.get("/exoplanets", response_model=List[Exoplanet])
def list_exoplanets():
    return MOCK


