from apscheduler.schedulers.background import BackgroundScheduler
from django_apscheduler.jobstores import DjangoJobStore
from django.core.management import call_command
import atexit

def tarea_monitoreo():
    print("--- EJECUTANDO CAPTURA AUTOMÁTICA DE BOLIVIA ---")
    call_command('monitorear_bolivia')

def start():
    scheduler = BackgroundScheduler()
    scheduler.add_jobstore(DjangoJobStore(), "default")
    
    scheduler.add_job(
        tarea_monitoreo,
        trigger='interval',
        minutes=1, 
        id="monitor_bolivia_job",
        replace_existing=True,
    )
    
    scheduler.start()
    print("--- RELOJ DE MONITOREO ACTIVADO ---")
    atexit.register(lambda: scheduler.shutdown()) 