import { isRejectedWithValue } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { setRights, setToken, setUser } from "../redux/authSlice";

/**
 * Middleware function for handling RTK Query errors.
 * It logs rejected actions, handles 401 unauthorized errors,
 * and displays error messages using toast notifications.
 *
 * @param {Object} api - The Redux API object.
 * @returns {Function} A middleware function that takes next and action as parameters.
 */

export const rtkQueryErrorLogger = (api) => (next) => (action) => {
  if (!isRejectedWithValue(action)) return next(action);

  const payload = action?.payload ?? {};
  const status = payload.originalStatus ?? payload.status;
  if (status === 401) {
    api.dispatch(setToken(null));
    api.dispatch(setUser(null));
    api.dispatch(setRights(null));

    toast.error("Your session has expired. Please log in again.");
    return next(action);
  }

  let message = "An unexpected error occurred";

  if (payload.data) {
    if (typeof payload.data === "string") {
      message = payload.status;
    } else if (typeof payload.data === "object" && payload.data.message) {
      message = payload.data.message;
    } else if (payload.error) {
      message = payload.error;
    }
  }

  toast.error(message);

  return next(action);
};
