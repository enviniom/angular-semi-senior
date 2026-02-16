import { Observable } from "rxjs";
import { Product } from "./model";

export abstract class ProductRepository {
  abstract getAll(): Promise<Product[]>;
  abstract create(product: Product): Promise<Product>;
  abstract update(id: string, product: Product): Promise<Product>;
  abstract delete(id: string): Promise<void>;
  abstract verifyId(id: string): Observable<boolean>;
}
