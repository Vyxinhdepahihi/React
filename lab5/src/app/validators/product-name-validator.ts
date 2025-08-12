// 📄 src/app/validators/product-name.validator.ts
import { AbstractControl, ValidationErrors } from '@angular/forms';

export function forbiddenWordsValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value?.toLowerCase();
  if (value.includes('ma túy') || value.includes('hàng trắng')) {
    return { forbidden: true };
  }
  return null;
}
