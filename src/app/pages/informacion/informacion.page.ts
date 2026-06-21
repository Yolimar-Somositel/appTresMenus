import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonIcon, IonLabel,
  IonAvatar // <--- Asegúrate de que esta línea esté aquí
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { person, personCircle, codeWorking, apps } from 'ionicons/icons';

@Component({
  selector: 'app-informacion',
  templateUrl: './informacion.page.html',
  styleUrls: ['./informacion.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonIcon, IonLabel,
    IonAvatar, // <--- Y agrégalo aquí también
    CommonModule, FormsModule
  ]
})
export class InformacionPage implements OnInit {
  constructor() {
    addIcons({ person, 'person-circle': personCircle, 'code-working': codeWorking, apps });
  }

  ngOnInit() { }
}
