import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CommonModule } from '@angular/common';
import {ThreeSceneComponent} from './components/three-scene/three-scene.component'
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,ThreeSceneComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'

})
export class AppComponent {
  title = 'angular-app';
  continents:any;
  async fetching(){
    
  let json= await fetch("http://localhost:8000/continent_listing/");
  this.continents=await json.json();
  console.log(this.continents)
  }
  
}
