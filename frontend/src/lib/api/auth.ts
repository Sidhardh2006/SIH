const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface UserOut {
  id: string;
  email: string;
  full_name: string;
  is_active: boolean;
}

export interface TokenOut {
  access_token: string;
  token_type: string;
}

interface APIEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export async function loginUser(email: string, password: string): Promise<TokenOut> {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const json: APIEnvelope<TokenOut> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Login failed.");
  }

  return json.data;
}

export async function registerUser(email: string, password: string, fullName: string): Promise<UserOut> {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password, full_name: fullName }),
  });

  const json: APIEnvelope<UserOut> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Registration failed.");
  }

  return json.data;
}

export async function getCurrentUser(token: string): Promise<UserOut> {
  const response = await fetch(`${API_URL}/api/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const json: APIEnvelope<UserOut> = await response.json();

  if (!response.ok || !json.success || !json.data) {
    throw new Error(json.error || json.message || "Failed to retrieve user details.");
  }

  return json.data;
}
