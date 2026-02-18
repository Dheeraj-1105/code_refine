def build_prompt(code):
    return f"""
You are a senior software engineer.

Analyze the following code and return the result in JSON format with these fields:

code_review
bugs
performance_issues
security_issues
optimized_code

Each issue must contain:

line_number

issue

explanation

fix_suggestion

Code:
{code}
"""