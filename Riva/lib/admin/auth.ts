// Simple session-based authentication for admin panel
// In production, use a proper authentication library like NextAuth.js

export interface AdminUser {
  id: string;
  username: string;
  email: string;
}

// In production, store this in environment variables or a secure database
const ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USERNAME || "admin",
  password: process.env.ADMIN_PASSWORD || "admin123", // Change this in production!
};

export function verifyCredentials(username: string, password: string): boolean {
  return (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  );
}

export function createSession(): string {
  // In production, use proper session management
  return `admin_session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

export function validateSession(sessionId: string): boolean {
  // In production, validate against a session store
  return sessionId?.startsWith("admin_session_");
}

