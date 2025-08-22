from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import ChatMessage
from .services import OpenAIService

@api_view(['POST'])
def chat_message(request):
    user_message = request.data.get("message", '')
    if not user_message:
        return Response(
            {'error': 'Message is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    ai_response = OpenAIService.get_interview_response(user_message)
    chat = ChatMessage.objects.create(
        user_message=user_message,
        ai_response=ai_response
    )

    return Response({
        'id': chat.id,
        'user_message': chat.user_message,
        'ai_response': chat.ai_response,
        'created_at': chat.created_at
    })