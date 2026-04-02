import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view
from .models import RegistroUsuario, CapturaClimatica 
from .serializers import CapturaClimaticaSerializer
from django.contrib.auth.hashers import make_password, check_password

@api_view(['GET'])
def telemetria_proxy_view(request):
    lat = request.GET.get('lat')
    lon = request.GET.get('lon')
    
    if not lat or not lon:
        return Response({"error": "Coordenadas ausentes"}, status=400)

    API_KEY_WEATHER = '9350bc1e2a27af0c161a776609588edc'
    
    try:
        url_clima = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY_WEATHER}&units=metric&lang=es"
        res_clima = requests.get(url_clima, timeout=5).json()

        if res_clima.get('cod') != 200:
            return Response({"error": "Error API Clima"}, status=400)

        main_data = res_clima.get('main', {})
        presion_estacion = main_data.get('grnd_level')
        presion_mar = main_data.get('pressure', 1013.25)
        temp_c = main_data.get('temp', 15)
        temp_k = temp_c + 273.15

        if presion_estacion:
            altitud_final = round(((pow((presion_mar / presion_estacion), (1/5.257)) - 1) * temp_k) / 0.0065)
        else:
            altitud_final = round((44330 * (1 - pow(presion_mar / 1013.25, 0.1903))))

        f_lon = float(lon)
        if f_lon < -67.5 and altitud_final < 2000:
            altitud_final += 3600
        elif f_lon > -62.0 and altitud_final > 1000:
            altitud_final = round(altitud_final / 10)

        if altitud_final < 0: altitud_final = 0

        return Response({
            'temperatura': round(temp_c),
            'humedad': main_data.get('humidity'),
            'descripcion': res_clima['weather'][0]['description'].upper(),
            'lugar': res_clima.get('name', 'ZONA RURAL').upper(),
            'altitud': altitud_final
        }, status=200)

    except Exception as e:
        return Response({"error": str(e)}, status=500)

@api_view(['POST'])
def capturar_datos_view(request):
    serializer = CapturaClimaticaSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"status": "success"}, status=201)
    return Response(serializer.errors, status=400)

class RegisterView(APIView):
    def post(self, request):
        data = request.data
        try:
            hashed_password = make_password(data.get('password'))
            usuario = RegistroUsuario.objects.create(
                nombre=data.get('nombre'),
                email=data.get('email'),
                password=hashed_password,
                departamento=data.get('departamento')
            )
            return Response({"status": "success", "id": usuario.id}, status=201)
        except Exception as e:
            return Response({"error": str(e)}, status=400)

class LoginView(APIView):
    def post(self, request):
        data = request.data
        try:
            usuario = RegistroUsuario.objects.get(email=data.get('email'))
            if check_password(data.get('password'), usuario.password):
                return Response({
                    "status": "success",
                    "user": {
                        "nombre": usuario.nombre,
                        "email": usuario.email,
                        "departamento": usuario.departamento
                    }
                }, status=200)
            return Response({"error": "Password incorrecto"}, status=401)
        except RegistroUsuario.DoesNotExist:
            return Response({"error": "No existe"}, status=404)
        