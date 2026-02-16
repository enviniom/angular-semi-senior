import { inject, Injectable } from "@angular/core";
import { AbstractControl, AsyncValidator, ValidationErrors } from "@angular/forms";
import { catchError, map, Observable, of } from "rxjs";
import { Facade } from "./facade";

@Injectable({providedIn: 'root'})
export class IdExistsValidator implements AsyncValidator {
  private readonly facade = inject(Facade);
  validate(control: AbstractControl): Observable<ValidationErrors | null> {
    return this.facade.verifyId(control.value).pipe(
      map((isTaken) => (isTaken ? {idExists: true} : null)),
      catchError(() => of(null)),
    );
  }
}