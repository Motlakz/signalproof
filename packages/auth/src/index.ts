// @signalproof/auth
// Firebase authentication and RBAC utilities

// Placeholder - will be implemented in Phase 2 & 3

export function verifySession(token: string) {
  // Placeholder - will verify Firebase session in Phase 2
  return { valid: false };
}

export function checkPermission(role: string, permission: string) {
  // Placeholder - will implement RBAC in Phase 3
  return false;
}

export const roles = ['Owner', 'Admin', 'Agent', 'Viewer'] as const;
export type Role = typeof roles[number];
