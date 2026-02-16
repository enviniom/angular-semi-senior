import { FormControl, FormGroup } from "@angular/forms";

export function getErrorMessage(form: FormGroup, fieldName: string): string {
    const control = form.get(fieldName);
    
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    const errors = control.errors;

    if (errors['required']) {
      return 'Este campo es obligatorio';
    }

    if (errors['idExists']) {
      return 'El ID ya existe. Por favor, elija uno diferente';
    }

    if (errors['minlength']) {
      const requiredLength = errors['minlength'].requiredLength;
      const actualLength = errors['minlength'].actualLength;
      return `Debe tener al menos ${requiredLength} caracteres (tiene ${actualLength})`;
    }

    if (errors['maxlength']) {
      const requiredLength = errors['maxlength'].requiredLength;
      const actualLength = errors['maxlength'].actualLength;
      return `No debe exceder ${requiredLength} caracteres (tiene ${actualLength})`;
    }

    if (errors['min']) {
      return `El valor mínimo es ${errors['min'].min}`;
    }

    if (errors['max']) {
      return `El valor máximo es ${errors['max'].max}`;
    }

    if (errors['email']) {
      return 'Ingrese un correo electrónico válido';
    }

    if (errors['pattern']) {
      return 'El formato ingresado no es válido';
    }

    if (errors['ddmmyyyy']) {
      return 'Formato de fecha inválido. Use dd/mm/aaaa';
    }

    if (errors['pastDate']) {
      return 'La fecha no puede ser anterior a hoy';
    }

    if (errors['revisionBeforeRelease']) {
      return 'La fecha de revisión debe ser posterior a la de liberación';
    }

    // Error genérico
    return 'El valor ingresado no es válido';
  }