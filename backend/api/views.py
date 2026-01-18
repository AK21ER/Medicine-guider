from rest_framework import views, status, generics
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from .models import MedicineQuery
from .serializers import MedicineQuerySerializer
from .services import analyze_medicine_content

class MedicineUploadView(views.APIView):
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def post(self, request, *args, **kwargs):
        serializer = MedicineQuerySerializer(data=request.data)
        if serializer.is_valid():
            instance = serializer.save()
            
            # Perform AI Analysis
            try:
                if instance.image:
                    input_data = instance.image.path
                    input_type = 'image'
                else:
                    input_data = instance.query_text
                    input_type = 'text'
                
                analysis_result = analyze_medicine_content(input_data, input_type)
                
                # Update instance with result
                instance.response_data = analysis_result
                instance.save()
                
                return Response(MedicineQuerySerializer(instance).data, status=status.HTTP_201_CREATED)
            except Exception as e:
                return Response({"error": f"Analysis failed: {str(e)}", "data": MedicineQuerySerializer(instance).data}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class MedicineDetailView(generics.RetrieveAPIView):
    queryset = MedicineQuery.objects.all()
    serializer_class = MedicineQuerySerializer
