import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Templateform } from './templateform/templateform';
import { Reactiveform } from './reactiveform/reactiveform';
@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,Templateform, Reactiveform],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
