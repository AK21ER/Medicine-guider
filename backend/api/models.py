from django.db import models

class MedicineQuery(models.Model):
    image = models.ImageField(upload_to='medicines/', null=True, blank=True)
    query_text = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    # Storing the raw AI response or structured data
    response_data = models.JSONField(null=True, blank=True)

    def __str__(self):
        return f"Query {self.id} at {self.created_at}"
