from app.services.groq_service import llm

response = llm.invoke("Say Hello")

print(response.content)