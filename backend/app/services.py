import subprocess
import json

# Full path to Ollama executable
OLLAMA_PATH = r"C:\Users\najay\AppData\Local\Programs\Ollama\ollama.exe"

def generate_work_order_from_llm(complaint: str) -> dict:
    prompt = f"""
    You are an automotive service assistant. Generate a JSON work order with:
    - issue_summary
    - subsystem
    - severity (High, Medium, Low)
    - checklist (list of tasks)
    - estimated_labor_hours (number)
    Complaint: "{complaint}"
    Return ONLY valid JSON.
    """

    try:
        result = subprocess.run(
            [OLLAMA_PATH, "run", "tinyllama", "--prompt", prompt, "--json"],
            capture_output=True,
            text=True,
            check=True
        )

        print("OLLAMA RAW OUTPUT:", result.stdout)  # debug
        work_order = json.loads(result.stdout.strip())

    except Exception as e:
        print("Fallback used:", e)
        work_order = {
            "issue_summary": complaint,
            "subsystem": "General",
            "severity": "Medium",
            "checklist": ["Inspect vehicle", "Test drive", "Check parts"],
            "estimated_labor_hours": 1.5
        }

    return work_order