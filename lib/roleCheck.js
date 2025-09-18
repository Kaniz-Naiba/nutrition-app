// Allowed roles: "user", "nutritionist", "researcher", "admin"
export function hasAccess(userRole, allowedRoles) {
  return allowedRoles.includes(userRole);
}
