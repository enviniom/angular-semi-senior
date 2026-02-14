import { Injectable } from '@angular/core';
import { ProductRepository } from '../domain/repository';
import { Product } from '../domain/model';
import { HttpClient } from '@angular/common/http';
import {  firstValueFrom } from 'rxjs'
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Api extends ProductRepository {
  private url = environment.baseUrl + environment.productsUrl;

  constructor(private http: HttpClient) {
    super();
  }

  override async getAll(): Promise<Product[]> {
    const response = await firstValueFrom(
      this.http.get<{data: Product[]}>(this.url)
    );
    return response.data;
  }
  override async create(product: Product): Promise<Product> {
    const response = await firstValueFrom(
      this.http.post<{data: Product}>(this.url, product)
    );
    return response.data;
  }
  override async update(id: string, product: Product): Promise<Product> {
     const response = await firstValueFrom(
      this.http.put<{data: Product}>(this.url + "/" + id, product)
    );
    return response.data;
  }
  override async delete(id: string): Promise<void> {
    await firstValueFrom(
      this.http.delete(this.url + id)
    );
  }
  override async verifyId(id: string): Promise<boolean> {
    return await firstValueFrom(
      this.http.get<boolean>(this.url + '/verification/' + id)
    );
  }
  
}
