import openai
from decouple import config


class OpenAIService:
    @staticmethod
    def get_interview_response(user_message):
        try:
            # Initialize OpenAI client with API key
            client = openai.OpenAI(
                api_key=config('OPENAI_API_KEY')
            )
            
            system_message = (
                "You are an expert interview coach. Help the user prepare "
                "for technical interviews by providing insightful questions, "
                "explanations, and feedback. Focus on React, Python, "
                "Django REST Framework topics."
            )

            response = client.chat.completions.create(
                model='gpt-3.5-turbo',
                messages=[
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": user_message}
                ],
                max_tokens=500,
                temperature=0.7
            )

            return response.choices[0].message.content
            
        except Exception as e:
            error_msg = str(e)
            
            if "quota" in error_msg.lower() or "429" in error_msg:
                return ("🚨 OpenAI quota exceeded! Please check your billing settings at https://platform.openai.com/usage")
            elif "api_key" in error_msg.lower() or "authentication" in error_msg.lower():
                return ("🔑 API Key issue! Please verify your OpenAI API key is correct and active.")
            else:
                return f"OpenAI Error: {error_msg}"