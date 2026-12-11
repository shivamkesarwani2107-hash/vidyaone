const API_BASE_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    auth = false,
    headers: customHeaders = {},
    signal,
  } = options;

  const headers = { ...customHeaders };
  const token = auth ? localStorage.getItem("vidyaoneToken") : null;

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = "Bearer " + token;
  }

  let response;

  try {
    response = await fetch(API_BASE_URL + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError(
      "Unable to connect to VidyaOne server. Please check that the backend is running.",
      0
    );
  }

  let data;

  try {
    // Use a cloned native Response so the original body remains available
    // when an HTML or otherwise invalid response needs a readable error.
    // Test mocks may expose json() without clone() or text().
    const jsonResponse =
      typeof response.clone === "function" ? response.clone() : response;

    if (typeof jsonResponse.json !== "function") {
      throw new Error("The response does not support JSON parsing.");
    }

    data = await jsonResponse.json();
  } catch {
    let responseText = "";

    try {
      if (typeof response.text === "function") {
        responseText = await response.text();
      }
    } catch {
      responseText = "";
    }

    if (responseText) {
      try {
        data = JSON.parse(responseText);
      } catch {
        const contentType = response.headers?.get?.("content-type") || "";
        const message = contentType.includes("text/html")
          ? "The API returned an HTML page instead of JSON. Check that REACT_APP_API_URL points to the deployed backend API and that the backend is running."
          : "The server returned an invalid response. Please check the backend logs.";

        throw new ApiError(message, response.status);
      }
    } else {
      throw new ApiError(
        "The server returned an invalid response. Please check the backend logs.",
        response.status
      );
    }
  }

  if (!response.ok || data.success === false) {
    throw new ApiError(
      data.message || "The request could not be completed.",
      response.status,
      data.details || null
    );
  }

  return data;
}

export { API_BASE_URL };
