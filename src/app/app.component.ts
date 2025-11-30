import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import Aos from 'aos';
import { NavbarComponent } from "./module/navbar/navbar.component";
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent,ButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'xmart';

   ngOnInit() {
    Aos.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    });
  }
}
