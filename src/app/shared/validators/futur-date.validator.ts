import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function futureDateValidator(days: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // handled by required validator if needed
    }

    const selectedDate = new Date(control.value);
    if (isNaN(selectedDate.getTime())) {
      return { futureDateInvalid: 'Date invalide' };
    }

    const today = new Date();
    const minDate = new Date();
    minDate.setDate(today.getDate() + days);

    if (selectedDate.getTime() < minDate.getTime()) {
      return { futureDateInvalid: `La date doit être dans le futur, minimum ${days} jours à partir d\'aujourd\'hui.` };
    }

    return null;
  };
}
