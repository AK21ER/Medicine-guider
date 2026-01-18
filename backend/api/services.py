import os
from google import genai
import json
from PIL import Image

# Helper to configure AI
def get_client():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("WARNING: GEMINI_API_KEY not found. Using Mock AI Service.")
        return None
    
    return genai.Client(api_key=api_key)

def analyze_medicine_content(input_data, input_type='image'):
    """
    Analyzes the medicine image or text using Google Gemini.
    """
    print(f"Analyzing {input_type}...")
    
    client = get_client()
    
    # Prompt emphasizing the new requirements
    system_prompt = """
    You are an expert medical assistant for the general public. 
    Analyze the following medicine (provided as an image or name/description).
    
    Provide a JSON response with the following keys MUST BE VALID JSON:
    - "name": Genetic and Brand name.
    - "description": Simple explanation of what it is.
    - "uses": List of common conditions it treats.
    - "howItWorks": Basic explanation of mechanism.
    - "whenToTake": General guidance (e.g. morning, night, with pain).
    - "howToTake": Instructions (e.g. with food, empty stomach).
    - "sideEffects": Common side effects.
    - "warnings": Critical safety warnings (pregnancy, children, etc).
    - "interactions": Common drug interactions.
    - "advice": General educational advice.
    
    IMPORTANT: 
    - Use simple, plain language suitable for elderly or non-tech users.
    - DISCLAIMER: Explicitly state in "advice" that this is educational only.
    - If the image/text is NOT a medicine, return {"error": "Not a medicine"}.
    - RETURN ONLY RAW JSON. NO MARKDOWN.
    """

    if client:
        try:
            content = [system_prompt]
            if input_type == 'image':
                img = Image.open(input_data)
                content.append(img)
            else:
                content.append(f"Medicine Name/Query: {input_data}")

            # List of models to try in order of preference
            models_to_try = [
                'gemini-2.0-flash',
                'gemini-flash-latest',
                'gemini-1.5-flash'
            ]
            
            response = None
            last_error = None

            for model_name in models_to_try:
                try:
                    print(f"Attempting analysis with model: {model_name}...")
                    response = client.models.generate_content(
                        model=model_name,
                        contents=content
                    )
                    break # Success, exit loop
                except Exception as e:
                    print(f"Error with {model_name}: {e}")
                    last_error = e
                    continue # Try next model
            
            if not response:
                raise last_error or Exception("All models failed")
            
            # Clean response
            text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text)

        except Exception as e:
            print(f"AI Service Error: {e}")
            # Fallback will trigger below if this fails
    
    # Mock Response (Updated with new fields)
    return {
        "name": "Simulated Medicine (Mock)",
        "description": "Mock result. AI Key missing or Service Error.",
        "uses": ["Pain relief", "Fever"],
        "howItWorks": "Blocks pain signals.",
        "whenToTake": "As needed for pain.",
        "howToTake": "With a full glass of water.",
        "sideEffects": ["Nausea", "Sleepiness"],
        "warnings": ["Consult a doctor."],
        "interactions": ["Alcohol"],
        "advice": "This is a simulation. Please configure the API Key."
    }

