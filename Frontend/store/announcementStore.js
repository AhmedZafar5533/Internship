import { toast } from "sonner";
import { create } from "zustand";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAnnouncementStore = create((set, get) => ({
  announcements: [],
  loading: false,

  fetchAnnouncements: async () => {
    try {
      set({ loading: true });
      const response = await fetch(
        "http://localhost:3000/api/announcement/all",
        {
          credentials: "include",
        }
      );
      if (!response.ok) {
        toast.error(data.message || "Failed to fetch announcements.");
      }
      if (response.status === 200) {
        const data = await response.json();
        console.log(data);
        set({ announcements: data.data });
        console.log(get().announcements);
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch announcements.");
    } finally {
      set({ loading: false });
    }
  },

  deleteAnnouncement: async (id) => {
    try {
      set({ loading: true, error: null });
      const response = await fetch(
        "http://localhost:3000/api/announcement/delete/" + id,
        {
          method: "DELETE",

          credentials: "include",
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to delete announcement."
        );
      }
      if (response.status === 200) {
        toast.success(data.message || "Announcement deleted successfully.");
        set((state) => ({
          announcements: state.announcements.filter((item) => item._id !== id),
        }));
        return true;
      }
    } catch (error) {
      toast.error(error.message || "Failed to delete announcement.");
    } finally {
      set({ loading: false });
    }
  },

  updateAnnouncement: async (id, dataTosen) => {
    try {
      set({ loading: true, error: null });
      const response = await fetch(
        "http://localhost:3000/api/announcement/update/" + id,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataTosen),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to update announcement."
        );
      }
      if (response.status === 200) {
        toast.success(data.message || "Announcement updated successfully.");
        set((state) => ({
          announcements: state.announcements.filter((item) => item._id !== id),
        }));
        return true;
      }
    } catch (error) {
      toast.error(error.message || "Failed to update announcement.");
    } finally {
      set({ loading: false });
    }
  },

  addAnnouncement: async (announcement) => {
    try {
      set({ loading: true, error: null });
      const response = await fetch(
        "http://localhost:3000/api/announcement/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(announcement),
          credentials: "include",
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to create announcement."
        );
      }
      if (response.status === 201) {
        toast.success(data.message || "Announcement created successfully.");
        return true;
      }
    } catch (error) {
      toast.error(error.message || "Failed to create announcement.");
    } finally {
      set({ loading: false });
    }
  },
}));
