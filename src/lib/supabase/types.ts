import type { ServiceSlug } from "@/lib/services";

export type AppointmentStatus = "new" | "confirmed" | "completed" | "cancelled";

/** Hand-written to match supabase/migrations. Update both together. */
export type Database = {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string;
          service: ServiceSlug;
          starts_at: string;
          name: string;
          email: string;
          phone: string;
          status: AppointmentStatus;
          created_at: string;
        };
        Insert: {
          service: ServiceSlug;
          starts_at: string;
          name: string;
          email: string;
          phone: string;
        };
        Update: { starts_at?: string; status?: AppointmentStatus };
        Relationships: [];
      };
      contact_requests: {
        Row: {
          id: string;
          service: ServiceSlug;
          preferred_date: string;
          name: string;
          email: string;
          phone: string;
          message: string;
          handled: boolean;
          created_at: string;
        };
        Insert: {
          service: ServiceSlug;
          preferred_date: string;
          name: string;
          email: string;
          phone: string;
          message: string;
        };
        Update: { handled?: boolean };
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: {
      get_taken_slots: {
        Args: Record<never, never>;
        Returns: { starts_at: string }[];
      };
    };
  };
};
