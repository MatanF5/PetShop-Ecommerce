import axios from "axios";

const BASE_URL = "http://localhost:5000/api/";

// NOTE: The TOKEN is hardcoded here. For a production application, 
// this token should be dynamically retrieved from localStorage or sessionStorage 
// after a user logs in and stored securely. The current implementation 
// will always use this specific token for `userRequest`, which is not secure or functional for different users.
// It's recommended to remove this hardcoded token and implement dynamic token retrieval.
// Example: const TOKEN = JSON.parse(localStorage.getItem("user"))?.accessToken;
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjYyZTAyNDczMTBjZjhkMjcwYzZjZWUzMSIsImlzQWRtaW4iOnRydWUsImlhdCI6MTY1OTAzODQ3NCwiZXhwIjoxNjg0OTU4NDc0fQ.AOlHcs2wPtO13wgeix9Pg8LtqXGL4GDiZrpguIh7vMo";

/**
 * Axios instance for making public requests to the API.
 * Does not include authorization headers.
 */
export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

/**
 * Axios instance for making authenticated requests to the API.
 * Attempts to include the JWT token in the 'token' header.
 * IMPORTANT: The current implementation uses a hardcoded token.
 * This will likely lead to authentication errors for actual users.
 * 
 * For correct functionality, the token should be dynamically fetched from 
 * local storage (after login) and passed in the headers.
 */
export const userRequest = axios.create({
  baseURL: BASE_URL,
  // 'header' is incorrect; it should be 'headers'.
  // Also, the token should be dynamically retrieved and formatted as 'Bearer <token>'.
  // The current hardcoded token and incorrect header name will cause issues.
  headers: { token: `Bearer ${TOKEN}` },
});

// Optional: Add an interceptor to automatically handle token refresh or unauthorized access
userRequest.interceptors.response.use(
  (response) => {
    // If the request is successful, return the response
    return response;
  },
  (error) => {
    // If the response status is 401 (Unauthorized) or 403 (Forbidden)
    if (error.response.status === 401 || error.response.status === 403) {
      // Handle unauthorized access, e.g., redirect to login page
      // This assumes user data is stored in localStorage under the key 'user'
      // and contains an accessToken.
      localStorage.removeItem("user"); // Clear user data
      window.location.href = "/login"; // Redirect to login page
    }
    // For any other errors, reject the promise with the error object
    return Promise.reject(error);
  }
);
