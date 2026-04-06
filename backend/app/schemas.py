from pydantic import BaseModel

class IntakeRequest(BaseModel):
    complaint: str
    vin: str
    mileage: int