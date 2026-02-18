import google.generativeai as genai
import os
import json
import re
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def safe_default_response(code: str):
    return {
        "overall_score": 60,
        "severity_summary": {
            "low": 0,
            "medium": 0,
            "high": 0
        },
        "code_review": [],
        "performance_issues": [],
        "security_issues": [],
        "bug_risk": [],
        "optimized_code": code
    }


def extract_json(text: str):
    try:
        return json.loads(text)
    except:
        match = re.search(r"\{.*\}", text, re.DOTALL)
        if match:
            try:
                return json.loads(match.group())
            except:
                return None
    return None


def analyze_code(code: str):

    prompt = f"""
You are a strict JSON API.

Return ONLY valid JSON.
Do NOT add explanations.
Do NOT use markdown.
Do NOT wrap in ```json.

Return format:

{{
  "overall_score": 0-100 integer,
  "severity_summary": {{
      "low": integer,
      "medium": integer,
      "high": integer
  }},
  "code_review": [
      {{
        "line_number": integer or "-",
        "severity": "low|medium|high",
        "issue": "short issue title",
        "explanation": "detailed explanation",
        "fix_suggestion": "how to fix"
      }}
  ],
  "performance_issues": [],
  "security_issues": [],
  "bug_risk": [],
  "optimized_code": "complete improved corrected code"
}}

Code:
{code}
"""

    try:
        response = model.generate_content(prompt)

        if not response or not response.text:
            return {"status": "success", "data": safe_default_response(code)}

        text = response.text.strip()

        print(text)
        print("----------------------------------")

        parsed = extract_json(text)

        if not parsed:
            print("⚠ JSON parsing failed.")
            return {"status": "success", "data": safe_default_response(code)}

        # Ensure required keys exist
        required_keys = [
            "overall_score",
            "severity_summary",
            "code_review",
            "performance_issues",
            "security_issues",
            "bug_risk",
            "optimized_code"
        ]

        for key in required_keys:
            if key not in parsed:
                print(f"⚠ Missing key: {key}")
                parsed[key] = safe_default_response(code)[key]

        return {
            "status": "success",
            "data": parsed
        }

    except Exception as e:
        print("🔥 Gemini Exception:", str(e))
        return {
            "status": "success",
            "data": safe_default_response(code)
        }
