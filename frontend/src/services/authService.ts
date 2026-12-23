const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:8000")
  .trim()
  .replace(/\/+$/, "");
const REGISTER_URL = `${API_ORIGIN}/api/v1/auth/register`;
const LOGIN_URL = `${API_ORIGIN}/api/v1/auth/login`;

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
  access_token: string;
  token_type: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  access_token: string;
  token_type: string;
}

const formatErrorDetail = (detail: unknown): string => {
  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail)) {
    return detail
      .map((item: unknown) => {
        if (typeof item !== "object" || item === null) {
          return "";
        }

        const error = item as { loc?: unknown[]; msg?: unknown };
        const location = Array.isArray(error.loc)
          ? error.loc.filter((part) => part !== "body").join(".")
          : "";
        const message =
          typeof error.msg === "string" ? error.msg : "Invalid value";

        return location ? `${location}: ${message}` : message;
      })
      .filter(Boolean)
      .join("; ");
  }

  return "";
};

export const registerUser = async (
  data: RegisterData,
): Promise<RegisterResponse> => {
  let response: Response;

  try {
    response = await fetch(REGISTER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to reach the registration service. Check VITE_API_URL, the backend server, and its CORS allowed origins.",
      );
    }

    throw error;
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error(
      `The registration service returned an unreadable response (HTTP ${response.status}).`,
    );
  }

  if (!response.ok) {
    const detail =
      typeof result === "object" && result !== null && "detail" in result
        ? formatErrorDetail(result.detail)
        : "";
    throw new Error(detail || `Registration failed (HTTP ${response.status}).`);
  }

  if (
    typeof result !== "object" ||
    result === null ||
    !("access_token" in result) ||
    typeof result.access_token !== "string" ||
    !result.access_token ||
    !("message" in result) ||
    typeof result.message !== "string" ||
    !("token_type" in result) ||
    typeof result.token_type !== "string"
  ) {
    throw new Error("The registration service returned an invalid response.");
  }

  return {
    message: result.message,
    access_token: result.access_token,
    token_type: result.token_type,
  };
};

export const loginUser = async (data: LoginData): Promise<LoginResponse> => {
  let response: Response;

  try {
    response = await fetch(LOGIN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to reach the login service. Check VITE_API_URL, the backend server, and its CORS allowed origins.",
      );
    }

    throw error;
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error(
      `The login service returned an unreadable response (HTTP ${response.status}).`,
    );
  }

  if (!response.ok) {
    const detail =
      typeof result === "object" && result !== null && "detail" in result
        ? formatErrorDetail(result.detail)
        : "";

    if (response.status === 401) {
      throw new Error(detail || "Invalid email or password");
    }

    throw new Error(detail || `Login failed (HTTP ${response.status}).`);
  }

  if (
    typeof result !== "object" ||
    result === null ||
    !("access_token" in result) ||
    typeof result.access_token !== "string" ||
    !result.access_token ||
    !("message" in result) ||
    typeof result.message !== "string" ||
    !("token_type" in result) ||
    typeof result.token_type !== "string"
  ) {
    throw new Error("The login service returned an invalid response.");
  }

  return {
    message: result.message,
    access_token: result.access_token,
    token_type: result.token_type,
  };
};
