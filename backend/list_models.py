import os
from google import genai
from dotenv import load_dotenv

load_dotenv(dotenv_path='medicine_project/.env')

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    print("API Key not found")
else:
    client = genai.Client(api_key=api_key)
    try:
        with open('models.txt', 'w') as f:
            for model in client.models.list():
                f.write(f"Model ID: {model.name}\n")
        print("Models written to models.txt")
    except Exception as e:
        print(f"Error listing models: {e}")
