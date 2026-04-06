# Revion Service Lane Copilot

**Automating Technician Administrative Work for Automotive Retail**  

This is a **demo MVP** that showcases how AI can help technicians reduce administrative overhead — a core pain point identified by Revion. The project demonstrates how **customer complaints can be converted into structured work orders**, including a technician checklist, subsystem categorization, estimated labor, and DMS synchronization.

---

##  Project Vision

Technicians spend **30-40% of their day on administrative tasks**, reducing the number of vehicles serviced and revenue generated.  

This demo aligns with Revion’s mission by:

- Automatically transforming complaints into structured work orders  
- Generating **technician checklists** for quick execution  
- Estimating labor and severity for each issue  
- Showing a workflow ready for **DMS integration**  

---

## 🛠 Tech Stack

**Frontend:**  

- React + TypeScript  
- Vite  
- CSS modules  

**Backend:**  

- FastAPI (Python)  
- `/api/intake` endpoint to generate work orders  
- Currently uses **fallback structured JSON**, ready for LLM integration  

**AI / LLM (optional for future demo):**  

- TinyLlama via Ollama or other local LLMs  
- Designed to replace fallback with **dynamic AI-generated work orders**  

---

##  Features

1. **Enter Customer Complaint**  
   Input complaint description, VIN, and mileage.  

2. **Generate Work Order**  
   Returns structured JSON including:  
   - Issue summary  
   - Subsystem (Brake, Engine, Electrical, etc.)  
   - Severity (High, Medium, Low)  
   - Technician checklist  
   - Estimated labor hours  

3. **Dashboard**  
   Displays all generated work orders for easy tracking.  

4. **Sync to DMS (Mock)**  
   Demonstrates workflow integration for automotive retail systems.  

---

##  Project Structure
'''
revion-service-lane-copilot/
│
├─ frontend/ # React + TypeScript frontend
│ ├─ src/
│ │ ├─ components/ # ComplaintInput, WorkOrderCard, Dashboard
│ │ ├─ App.tsx
│ │ ├─ main.tsx
│ │ └─ index.css
│ └─ package.json
│
├─ backend/ # FastAPI backend
│ ├─ app/
│ │ ├─ main.py # FastAPI endpoints
│ │ └─ services.py # Work order generation logic
│ └─ requirements.txt
│
'''
---

##  Run the Demo Locally

### Backend

bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload

### Frontend

cd frontend
npm install
npm run dev

Open browser: http://localhost:5173

Enter a complaint, VIN, and mileage → click Generate Work Order → see structured work order.

 AI / LLM Integration

The project is ready for TinyLlama or other local LLMs:

Replace fallback in services.py with:
from llama_cpp import Llama
import json

llm = Llama(model_path="path_to_tinyllama.bin")

def generate_work_order(complaint):
    prompt = f"""
    Automotive service assistant:
    Convert complaint into structured JSON work order.
    Complaint: "{complaint}"
    Return only JSON.
    """
    resp = llm(prompt=prompt, max_tokens=300)
    try:
        return json.loads(resp['choices'][0]['text'])
    except:
        # fallback
        return {
            "issue_summary": complaint,
            "subsystem": "General",
            "severity": "Medium",
            "checklist": ["Inspect vehicle","Test drive","Check parts"],
            "estimated_labor_hours":1.5
        }
This enables dynamic AI work orders in real-time.


Example

Input:

Complaint: "Grinding noise when braking hard"
VIN: "12345"
Mileage: 10

Generated Work Order (fallback / demo):

Issue: Grinding noise when braking hard
Subsystem: General
Severity: Medium
Estimated Labor: 1.5 hrs
Technician Checklist:
✅ Inspect vehicle
✅ Test drive
✅ Check parts
[Sync to DMS]
