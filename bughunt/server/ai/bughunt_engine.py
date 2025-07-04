import ast
import sys
import traceback

def analyze_code(code):
    try:
        # First check syntax
        ast.parse(code)
    except SyntaxError as e:
        return f"SyntaxError at line {e.lineno}: {e.msg}"

    try:
        # Then try executing it safely
        exec(code)
        return "No syntax or runtime errors found. Code looks good!"
    except Exception:
        return f"RuntimeError: {traceback.format_exc().splitlines()[-1]}"

if __name__ == '__main__':
    code = sys.stdin.read()
    print(analyze_code(code))
