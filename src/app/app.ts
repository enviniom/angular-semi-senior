import { Component, signal } from '@angular/core';
import { Main } from './layout/main/main';
import { RouterOutlet } from "../../node_modules/.pnpm/@angular+router@21.1.4_@angular+common@21.1.4_@angular+core@21.1.4_@angular+compiler@21_6eaeab7a266321429a960caa6c6a4da1/node_modules/@angular/router/types/_router_module-chunk";

@Component({
  selector: 'app-root',
  imports: [Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-semi-senior');
}
