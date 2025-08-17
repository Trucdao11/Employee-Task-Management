// src/services/authService.ts

export const authService = {
  login: (phoneNumber: string, code: string): boolean => {
    // Giả lập login thành công nếu user = admin, pass = 123
    if (phoneNumber) {
      localStorage.setItem("phoneNumber", phoneNumber);
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem("phoneNumber");
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem("phoneNumber");
  },
};
