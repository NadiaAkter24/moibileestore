// error.controller.js
// Import any necessary modules or dependencies
// Example: const SomeModule = require('some-module');
// Define your controller function
function getErrorMessage(err) {
  console.log(err);

  // If it's a Mongoose validation error
  if (err.errors) {
    for (let field in err.errors) {
      if (err.errors[field].message) return err.errors[field].message;
    }
  }

  // Fallback to err.message or generic message
  return err.message || 'Unknown server error';
}

function handleError(req, res) {
  // You can expand this to handle express errors globally if needed
}

export default {
  handleError,
  getErrorMessage
};
