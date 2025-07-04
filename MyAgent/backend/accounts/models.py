from django.db import models
from django.contrib.auth.models import User


class Customer(models.Model):
    agent = models.ForeignKey(User, on_delete=models.CASCADE, related_name='customers')
    personal_number = models.CharField(max_length=20)
    business_number = models.CharField(max_length=20)
    email = models.EmailField(blank=True, null=True)
    location_name = models.CharField(max_length=100)
    latitude = models.FloatField()
    longitude = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.personal_number} - {self.location_name}"
    
    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['agent', 'personal_number'], name='unique_personal_number_per_agent')
        ]