import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { Home } from './page/home/home';
import { Tophead } from './component/tophead/tophead';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Home,Tophead,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('final');
}
