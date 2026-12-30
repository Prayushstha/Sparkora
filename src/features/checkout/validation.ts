import type { Errors, FieldName } from './CustomerFields';

export function validateFields(form: FormData): Errors {
  const value = (key: FieldName) => String(form.get(key) ?? '').trim();
  const errors: Errors = {};
  if (!/\p{L}/u.test(value('name'))) errors.name = 'Enter your full name.';
  const phone = value('phone').replace(/[\s()-]/g, '');
  if (!/^\+?\d{7,15}$/.test(phone)) errors.phone = 'Enter a phone number with 7 to 15 digits.';
  if (value('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')))
    errors.email = 'Enter a valid email or leave this blank.';
  if (value('address').length < 3) errors.address = 'Enter a street address or area.';
  if (!/\p{L}/u.test(value('city'))) errors.city = 'Enter your city or municipality.';
  if (!/\p{L}/u.test(value('district'))) errors.district = 'Enter your district.';
  return errors;
}
