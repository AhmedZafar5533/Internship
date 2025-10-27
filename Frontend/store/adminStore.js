import { toast } from "sonner";
import { create } from "zustand";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAdminStore = create((set, get) => ({
  userRecords: [],
  loading: true,
  hasMore: true,
  getUserRecords: async (lastId) => {
    try {
      set({ loading: true });
      const url = lastId
        ? `${baseUrl}/admin/get/user-list?limit=25&lastId=${lastId}`
        : `${baseUrl}/admin/get/user-list?limit=25`;
      if (!get().hasMore) return;
      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });

      if (response.status === 200) {
        const data = await response.json();
        console.log(data);
        set((state) => {
          return {
            userRecords: [...state.userRecords, ...data.data],
          };
        });
        set({ hasMore: data.hasMore });
      }

      if (!response.ok) {
        const data = await response.json();
        set({ userRecords: [], hasMore: false });
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message || "Internal server error");
    } finally {
      set({ loading: false });
    }
  },
  deleteUser: async (id) => {
    try {
      const response = await fetch(`${baseUrl}/admin/delete/user/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (response.status === 200) {
        toast.success("User deleted successfully");
        return true;
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message || "Internal server error");
    }
  },
  updateUser: async (id, data) => {
    try {
      const response = await fetch(`${baseUrl}/admin/update/user/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      if (response.status === 200) {
        toast.success("User updated successfully");
        return true;
      } else {
        const data = await response.json();
        toast.error(data.message || "Error updating user");
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message || "Internal server error");
    }
  },
}));
