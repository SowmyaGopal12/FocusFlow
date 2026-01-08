"""
Run this script to find available Gemini models for your API key
"""
import google.generativeai as genai

# Your API key
GEMINI_API_KEY = "AIzaSyBo2DHrTr37O3YIK95iX4kZWWf_IOrSA7w"
genai.configure(api_key=GEMINI_API_KEY)

print("=" * 60)
print("AVAILABLE GEMINI MODELS")
print("=" * 60)

# List all available models
for model in genai.list_models():
    if 'generateContent' in model.supported_generation_methods:
        print(f"\n✅ Model: {model.name}")
        print(f"   Display Name: {model.display_name}")
        print(f"   Description: {model.description}")
        print(f"   Supported: {model.supported_generation_methods}")

print("\n" + "=" * 60)
print("TESTING MODELS")
print("=" * 60)

# Test common model names
test_models = [
    'gemini-pro',
    'gemini-1.5-pro',
    'gemini-1.5-flash',
    'gemini-1.5-flash-latest',
    'models/gemini-pro',
    'models/gemini-1.5-pro',
    'models/gemini-1.5-flash'
]

for model_name in test_models:
    try:
        print(f"\n🔍 Testing: {model_name}")
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Say 'Hello'")
        print(f"   ✅ SUCCESS: {response.text[:50]}")
        print(f"   👉 USE THIS MODEL: '{model_name}'")
        break  # Stop at first working model
    except Exception as e:
        print(f"   ❌ FAILED: {str(e)[:80]}")

print("\n" + "=" * 60)