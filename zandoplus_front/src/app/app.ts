import { Component, signal } from '@angular/core';
import { Header } from './component/header/header';
import { ProductCard } from './component/product-card/product-card';
import { FilterSideBar } from './component/filter-side-bar/filter-side-bar';

@Component({
  selector: 'app-root',
  imports: [ Header, FilterSideBar, ProductCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('zandoplus_front');
}
