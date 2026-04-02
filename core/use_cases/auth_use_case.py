from django.contrib.auth.hashers import make_password, check_password
from ..models import RegistroUsuario 

class RegisterUseCase:
    """Caso de uso para registrar un nuevo usuario en el sistema"""
    def execute(self, data):
        nombre = data.get('nombre')
        email = data.get('email')
        password = data.get('password')
        departamento = data.get('departamento')

      
        password_encriptada = make_password(password)

       
        return RegistroUsuario.objects.create(
            nombre=nombre,
            email=email,
            password=password_encriptada,
            departamento=departamento
        )

class LoginUseCase:
    """Caso de uso para validar credenciales"""
    def execute(self, email, password):
        try:
     
            usuario = RegistroUsuario.objects.get(email=email)
            
       
            if check_password(password, usuario.password):
                return {
                    "success": True, 
                    "user": {
                        "nombre": usuario.nombre,
                        "email": usuario.email,
                        "departamento": usuario.departamento
                    }
                }
            
            return {"success": False, "message": "Contraseña incorrecta"}
                
        except RegistroUsuario.DoesNotExist:
            return {"success": False, "message": "El usuario no existe"}
        except Exception as e:
          
            return {"success": False, "message": f"Error inesperado: {str(e)}"}