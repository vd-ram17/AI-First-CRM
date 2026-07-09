from app.services.extractor import extract_entities

text = """
Today I met Dr Ravi at Apollo Hospital.

We discussed Medicine A.

He requested sample packs.

Follow up next Monday.
"""

print(extract_entities(text))