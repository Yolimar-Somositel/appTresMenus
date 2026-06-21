import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonInput, 
  IonTextarea, IonButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.page.html',
  styleUrls: ['./contacto.page.scss'],
  standalone: true,
  // IMPORTANTE: Registro aquí todos los componentes visuales y el módulo de formularios interactivos
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonInput, 
    IonTextarea, IonButton, CommonModule, FormsModule, ReactiveFormsModule
  ]
})
export class ContactoPage implements OnInit {
  // Variable controladora del formulario estructural
  public formularioContacto!: FormGroup;

  // Inyectamos FormBuilder para establecer las reglas
  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.inicializarFormulario();
  }

  // Logica de validacion exigida por el docente 
  inicializarFormulario() {
    this.formularioContacto = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      asunto: ['', [Validators.required]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  // Evento que se dispara al enviar datos válidos
  
  enviarFormulario() {
    if (this.formularioContacto.valid) {
      console.log('¡Datos capturados con éxito por Yolimar!', this.formularioContacto.value);
      alert('Mensaje enviado de forma correcta (Revisa la consola F12)');
      this.formularioContacto.reset();
    }
  }

  // Evento para limpiar el formulario por completo
  limpiarFormulario() {
    this.formularioContacto.reset();
  }
}