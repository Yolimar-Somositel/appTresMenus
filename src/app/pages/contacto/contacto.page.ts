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
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonInput, 
    IonTextarea, IonButton, CommonModule, FormsModule, ReactiveFormsModule
  ]
})
export class ContactoPage implements OnInit {
  // Declaración explícita de la propiedad para que el HTML la reconozca
  public formularioContacto!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.formularioContacto = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      asunto: ['', [Validators.required]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  enviarFormulario() {
    if (this.formularioContacto.valid) {
      console.log('¡Datos capturados con éxito por Yolimar!', this.formularioContacto.value);
      alert('Mensaje enviado de forma correcta (Revisa la consola F12)');
      this.formularioContacto.reset();
    }
  }

  limpiarFormulario() {
    this.formularioContacto.reset();
  }
}