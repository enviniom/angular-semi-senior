import { Provider } from "@angular/core";
import { Facade } from "./application/facade";
import { ProductRepository } from "./domain/repository";
import { Api } from "./infraestructure/api";

export const PRODUCTS_PROVIDERS: Provider[] = [
    Facade,
    {
        provide: ProductRepository,
        useClass: Api
    }
];