import { toast } from "sonner";
import { create } from "zustand";

const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useComplaintStore = create((set) => ({
  resolvedComplaints: [],
  pendingComplaints: [],
  loading: false,
  addComplaint: async (complaint) => {
    set({ loading: true });
    try {
      const response = await fetch(baseUrl + "/complaint/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(complaint),
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to add complaint");
        return;
      }
      if (response.status === 201) {
        const data = await response.json();
        toast.success(data.message || "Complaint added successfully");
        return true;
      }
    } catch (error) {
      console.error(error);
      set({ loading: false });
    } finally {
      set({ loading: false });
    }
  },

  getComplaints: async (type) => {
    set({ loading: true });
    try {
      const response = await fetch(baseUrl + "/complaint/all-admin/" + type, {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to fetch complaints");
        return;
      }
      if (response.status === 200) {
        const data = await response.json();
        console.log("Admin Complaints:", data.data);
        set({ pendingComplaints: data.data });
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while fetching complaints");
    } finally {
      set({ loading: false });
    }
  },

  getResolvedComplaints: async (type) => {
    set({ loading: true });
    try {
      const response = await fetch(baseUrl + "/complaint/all-admin/" + type, {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to fetch complaints");
        return;
      }
      if (response.status === 200) {
        const data = await response.json();
        console.log("Admin Complaints:", data.data);
        set({ resolvedComplaints: data.data });
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while fetching complaints");
    } finally {
      set({ loading: false });
    }
  },

  updateComplaintStatus: async (id, status, data) => {
    set({ loading: true });
    try {
      const response = await fetch(baseUrl + "/complaint/update/" + id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
          resources: status === "resolved" ? data : [],
        }),
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to update complaint status");
        return;
      }
      if (response.status === 200) {
        const data = await response.json();
        if (data.resolved)
          set((state) => ({
            complaints: state.pendingComplaints.map((complaint) =>
              complaint._id === id ? data.data : complaint
            ),
          }));

        toast.success(data.message || "Complaint status updated successfully");
        return true;
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while updating complaint status");
    } finally {
      set({ loading: false });
    }
  },

  getUserComplaints: async () => {
    set({ loading: true });
    try {
      const response = await fetch(baseUrl + "/complaint/user/get", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to fetch complaints");
        return;
      }
      if (response.status === 200) {
        const data = await response.json();
        console.log("User Complaints:", data.data);
        set({ complaints: data.data });
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while fetching complaints");
    } finally {
      set({ loading: false });
    }
  },
}));
