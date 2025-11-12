import { validateUserForm } from './utils';

const userFormValues = {
  username: 'johndoe',
  email: 'john.doe@example.com',
  password: 'password123',
};

const validationErrors = validateUserForm(userFormValues);
if (Object.keys(validationErrors).length === 0) {
  console.log('Form is valid!');
} else {
  console.error('Validation errors:', validationErrors);
}