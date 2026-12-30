import { create } from 'zustand';

export const useLumosStore = create((set) => ({
  dashboardData: null,
  loading: false,
  
  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const token = localStorage.getItem('token');
      const base = import.meta.env.VITE_API_URL;
      const response = await fetch(`${base}/api/doctor/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok || !data?.success) {
        console.error('Failed to fetch dashboard:', data?.message || response.status);
        set({ dashboardData: null, loading: false });
        return;
      }
      set({ dashboardData: data.data, loading: false });
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
      set({ loading: false });
    }
  },
}));
