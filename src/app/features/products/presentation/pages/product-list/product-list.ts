import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Facade } from '../../../application/facade';
import { PRODUCTS_PROVIDERS } from '../../../providers';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  providers: [PRODUCTS_PROVIDERS],
})
export class ProductList implements OnInit {
  constructor(public facade: Facade) {}

  ngOnInit() {
    this.facade.loadProducts();
  }
}
