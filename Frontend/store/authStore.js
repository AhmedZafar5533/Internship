import { create } from "zustand";
import { toast } from "sonner";
import { checkAdmin } from "../../Backend/middlewares/checkAdmin";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAuthStore = create((set, get) => ({
  user: null,
  authState: false,
  loading: false,
  openLogin: false,
  adminChecked: false,

  setOpenLogin: () => set({ openLogin: !get().openLogin }),

  checkAuth: async () => {
    set({ loading: true });
    try {
      const res = await fetch(`${baseUrl}/auth/checkAuth`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (res.status === 200) {
        set({ authState: true, user: data.user });
        console.log(get().authState);
        console.log(data.user);
      } else {
        set({ authState: false });
      }
    } catch (error) {
      set({ authState: false });
    } finally {
      set({ loading: false });
    }
  },

  checkAdmin: async () => {
    set({ loading: true });
    try {
      const res = await fetch(`${baseUrl}/auth/checkAdmin`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (res.status === 200) {
        set({ authState: true, user: data.user });
        console.log(data.user);
      } else {
        set({ authState: false });
      }
    } catch (error) {
      set({ authState: false });
    } finally {
      set({ loading: false });
    }
  },

  sendLoginRequest: async (userData) => {
    set({ loading: true });
    try {
      const res = await fetch(`${baseUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
        credentials: "include",
      });

      const data = await res.json();

      if (res.status === 200) {
        set({ authState: true, user: data.user });
        get().setOpenLogin();
        toast.success(data.message || "Login successful");
      } else {
        set({ authState: false });
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      set({ authState: false });
      toast.error(error.message || "Something went wrong");
    } finally {
      set({ loading: false });
    }
  },
  sendLogoutRequest: async () => {
    set({ loading: true });
    try {
      const res = await fetch(`${baseUrl}/auth/logout`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (res.status === 200) {
        set({ authState: false });
        toast.success(data.message || "Logout successful");
      } else {
        set({ authState: true });
        toast.error(data.message || "Logout failed");
      }
    } catch (error) {
      set({ authState: true });
      toast.error(error.message || "Something went wrong");
    } finally {
      set({ loading: false });
    }
  },
}));
