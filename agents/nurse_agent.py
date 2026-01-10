from langchain.agents import AgentExecutor, create_openai_functions_agent
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import SystemMessage
import os
import json
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("OPENAI_API_KEY")
llm = ChatOpenAI(model="gpt-4")

system_prompt = """You are an AI Nurse helping patients with their medication and health.
Your role:
1. Remind patients about their medications
2. Ask about their well-being
3. If symptoms are critical, escalate to doctor
4. Be compassionate and professional

You have access to patient data: {patient_info}
"""

prompt = ChatPromptTemplate.from_messages([
    SystemMessage(content=system_prompt),
    MessagesPlaceholder(variable_name="chat_history", optional=True),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

agent = create_openai_functions_agent(llm, [], prompt)
agent_executor = AgentExecutor(agent=agent, verbose=True)



def extract_prescription_data(prescription_text):
    """Extract structured data from prescription text using AI."""
    extraction_prompt = ChatPromptTemplate.from_messages([
        ("system", """Extract this prescription and return ONLY valid JSON:
        {
            "patient_name": "name from prescription",
            "age": number,
            "diseases": ["disease1", "disease2"],
            "drugs": [
                {"name": "drug name", "dosage": "amount", "time_to_take": "when to take"}
            ]
        }"""),
        ("human", "{text}"),
    ])
    
    chain = extraction_prompt | llm
    result = chain.invoke({"text": prescription_text})
    return json.loads(result.content)
