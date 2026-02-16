import { Provider } from "@angular/core";
import { Facade } from "./application/facade";
import { ProductRepository } from "./domain/repository";
import { Api } from "./infraestructure/api";
import { IdExistsValidator } from "./application/id-exists.validator";

export const PRODUCTS_PROVIDERS: Provider[] = [
    Facade,
    {
        provide: ProductRepository,
        useClass: Api
    },
    IdExistsValidator,
    
];