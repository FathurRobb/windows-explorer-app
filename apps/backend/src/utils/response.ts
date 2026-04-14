export function successResponse<T>(data: T, message = "Success") {
  return {
    success: true,
    message,
    data,
    meta: null,
  };
}

export function errorResponse(message = "Error", errors: any = null) {
  return {
    success: false,
    message,
    errors,
  };
}
