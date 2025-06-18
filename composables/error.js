// composables/error.js
import { ref } from 'vue'

export function useErrorHandler() {
  const error = ref(null)
  const statusCode = ref(null)

  const statusMessages = {
    400: 'Please check your input and try again.',
    409: 'Conflict error. Please try again later.',
    498: 'Invalid token. Please log in again.',
    423: 'Resource is locked. Please try again later.',
    429: 'Too many requests. Please try again later.',
    422: 'Unprocessable entity. Please check your input.',
    default: 'An unexpected error occurred. Please try again.',
  }

  function handleError(err) {
    const errorResponse = err
    statusCode.value = errorResponse.status_code || err.response?.status || 500
    error.value = errorResponse.message ? statusMessages[statusCode.value] : statusMessages.default
    

    // Optional: Redirect on specific errors
     if (statusCode.value == 401) {
      if (process.client) {
            const theme = localStorage.getItem('color-theme'); // Save theme
    localStorage.clear(); // Clear everything
    if (theme) {
      localStorage.setItem('color-theme', theme); // Restore theme
    }
        navigateTo("/login?toast=Session Expired");
      }
     }
     if (statusCode.value == 440) {
      if (process.client) {
            const theme = localStorage.getItem('color-theme'); // Save theme
    localStorage.clear(); // Clear everything
    if (theme) {
      localStorage.setItem('color-theme', theme); // Restore theme
    }
        navigateTo("/login?toast=Session Expired");
      }
     }

        // Handle 409 with original message
    if (statusCode.value === 409 && errorResponse.message) {
      error.value = errorResponse.message;
    } else {
        error.value = errorResponse.message ? statusMessages[statusCode.value] || statusMessages.default : statusMessages.default;
    }


    return { error: error.value, statusCode: statusCode.value }
  }

  function clearError() {
    error.value = null
    statusCode.value = null
  }

  return { error, statusCode, handleError, clearError }
}
