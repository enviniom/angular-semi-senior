import { Product } from "./model";

export abstract class ProductRepository {
  abstract getProducts(): Promise<Product[]>;
  abstract getProduct(id: string): Promise<Product>;
  abstract createProduct(product: Product): Promise<Product>;
  abstract updateProduct(id: string, product: Product): Promise<Product>;
  abstract deleteProduct(id: string): Promise<void>;
  abstract verifyId(id: string): Promise<boolean>;
}
