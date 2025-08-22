from django.db import models

# Create your models here.
class ChatMessage(models.Model):
    user_message = models.TextField()
    ai_response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta: 
        ordering = ['-created_at']

    def __str__(self):
        return f"Chat {self.id}: {self.user_message[:50]}"  