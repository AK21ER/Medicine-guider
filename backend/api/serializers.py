from rest_framework import serializers
from .models import MedicineQuery

class MedicineQuerySerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicineQuery
        fields = ['id', 'image', 'query_text', 'created_at', 'response_data']
        read_only_fields = ['created_at', 'response_data']

    def validate(self, data):
        if not data.get('image') and not data.get('query_text'):
            raise serializers.ValidationError("Either an image or a text query must be provided.")
        return data
