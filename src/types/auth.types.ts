/**
 * Authentication Types
 * User, login, registration, and token types
 */

/**
 * User Entity
 */
export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Login Credentials
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Registration Data
 */
export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

/**
 * Authentication Response
 */
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

/**
 * Token Refresh Request
 */
export interface RefreshTokenRequest {
  refreshToken: string;
}

/**
 * Token Refresh Response
 */
export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

/**
 * Current User Response
 */
export interface CurrentUserResponse {
  user: User;
}

/**
 * Auth Store State
 */
export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

/**
 * Auth Store Actions
 */
export interface AuthActions {
  setAuth: (data: AuthResponse) => void;
  setUser: (user: User) => void;
  updateTokens: (accessToken: string, refreshToken: string) => void;
  clearAuth: () => void;
  setLoading: (isLoading: boolean) => void;
}

/**
 * Complete Auth Store Type
 */
export type AuthStore = AuthState & AuthActions;
