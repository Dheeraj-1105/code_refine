from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import hashlib
import re
import ast
from gemini_service import analyze_code

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

cache = {}

class CodeRequest(BaseModel):
    code: str


# -------- Language Detection --------
def detect_language(code: str):
    code_lower = code.lower()

    if "def " in code_lower or "print(" in code_lower:
        return "Python"

    if "public class" in code_lower or "system.out.println" in code_lower:
        return "Java"

    if "#include" in code_lower and "std::" in code_lower:
        return "C++"

    if "#include" in code_lower:
        return "C"

    if "console.log" in code_lower or "function " in code_lower:
        return "JavaScript"

    return "Unknown"



# -------- Metrics --------
def generate_metrics(code: str):
    lines = code.split("\n")
    return {
        "total_lines": len(lines),
        "blank_lines": sum(1 for l in lines if not l.strip()),
        "comment_lines": sum(1 for l in lines if l.strip().startswith(("#", "//"))),
        "function_count": len(re.findall(r'\bdef\b|\bfunction\b|\bvoid\b|\bint\b', code)),
        "complexity_score": min(100, len(lines) + 10)
    }


# -------- Local Bug Detection --------
def detect_local_issues(code: str, language: str):
    issues = []

    if language == "Python":
        try:
            ast.parse(code)
        except SyntaxError as e:
            issues.append({
                "line_number": e.lineno,
                "severity": "high",
                "issue": "Syntax Error",
                "explanation": e.msg,
                "fix_suggestion": "Fix Python syntax error."
            })

    if code.count("{") != code.count("}"):
        issues.append({
            "line_number": "-",
            "severity": "medium",
            "issue": "Unmatched curly braces",
            "explanation": "Braces mismatch detected.",
            "fix_suggestion": "Ensure all braces are properly closed."
        })

    return issues


@app.post("/analyze")
def analyze(request: CodeRequest):

    code_hash = hashlib.sha256(request.code.encode()).hexdigest()

    if code_hash in cache:
        return {"status": "success", "data": cache[code_hash], "cached": True}

    language = detect_language(request.code)
    metrics = generate_metrics(request.code)

    local_issues = detect_local_issues(request.code, language)

    ai_response = analyze_code(request.code)

    if ai_response["status"] != "success":
        return ai_response

    ai_data = ai_response["data"]

    merged_issues = local_issues + ai_data.get("code_review", [])

    result = {
        "overall_score": ai_data.get("overall_score", 80),
        "severity_summary": ai_data.get("severity_summary", {
            "low": 0,
            "medium": 0,
            "high": 0
        }),
        "code_review": merged_issues,
        "performance_issues": ai_data.get("performance_issues", []),
        "security_issues": ai_data.get("security_issues", []),
        "bug_risk": ai_data.get("bug_risk", []),
        "optimized_code": ai_data.get("optimized_code", request.code),
        "metrics": metrics,
        "language": language
    }

    cache[code_hash] = result

    return {"status": "success", "data": result, "cached": False}
