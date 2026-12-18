export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      board_randomizations: {
        Row: {
          away_axis: number[]
          board_state_hash: string | null
          claimed_count: number
          external_game_id: string | null
          game_id: string
          home_axis: number[]
          id: string
          kickoff_at: string | null
          player_count: number
          randomization_version: number
          randomized_at: string
          randomized_by: string | null
          scheduled_randomization_at: string | null
          trigger_source: string
        }
        ComputedFields: never
        Insert: {
          away_axis: number[]
          board_state_hash?: string | null
          claimed_count?: number
          external_game_id?: string | null
          game_id: string
          home_axis: number[]
          id?: string
          kickoff_at?: string | null
          player_count?: number
          randomization_version?: number
          randomized_at?: string
          randomized_by?: string | null
          scheduled_randomization_at?: string | null
          trigger_source?: string
        }
        Update: {
          away_axis?: number[]
          board_state_hash?: string | null
          claimed_count?: number
          external_game_id?: string | null
          game_id?: string
          home_axis?: number[]
          id?: string
          kickoff_at?: string | null
          player_count?: number
          randomization_version?: number
          randomized_at?: string
          randomized_by?: string | null
          scheduled_randomization_at?: string | null
          trigger_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "board_randomizations_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_kits: {
        Row: {
          background_color: string
          claimed_square_color: string | null
          company_name: string | null
          created_at: string
          id: string
          logo_url: string | null
          name: string
          owner_user_id: string
          primary_color: string
          secondary_color: string
          square_style: string
          updated_at: string
          winning_square_color: string | null
        }
        ComputedFields: never
        Insert: {
          background_color?: string
          claimed_square_color?: string | null
          company_name?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          owner_user_id: string
          primary_color?: string
          secondary_color?: string
          square_style?: string
          updated_at?: string
          winning_square_color?: string | null
        }
        Update: {
          background_color?: string
          claimed_square_color?: string | null
          company_name?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          owner_user_id?: string
          primary_color?: string
          secondary_color?: string
          square_style?: string
          updated_at?: string
          winning_square_color?: string | null
        }
        Relationships: []
      }
      game_entries: {
        Row: {
          created_at: string
          display_name: string
          entry_count: number
          game_id: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          entry_count?: number
          game_id: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          entry_count?: number
          game_id?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_entries_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_players: {
        Row: {
          avatar_url: string | null
          display_name: string
          game_id: string
          id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          display_name: string
          game_id: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          display_name?: string
          game_id?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_players_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          assignment_mode: string
          auto_sync_enabled: boolean
          away_axis: number[]
          away_score: number
          away_team: string
          board_locked: boolean
          board_randomized: boolean
          branding_background: string | null
          branding_claimed_color: string | null
          branding_company_name: string | null
          branding_enabled: boolean
          branding_logo_url: string | null
          branding_primary: string | null
          branding_secondary: string | null
          branding_square_style: string
          branding_winning_color: string | null
          clock: string
          commentator_catchphrases: string | null
          commentator_enabled: boolean
          commentator_intro_script: string | null
          commentator_last_spoken_at: string | null
          commentator_latest_audio_url: string | null
          commentator_latest_text: string | null
          commentator_name: string | null
          commentator_personality: string | null
          commentator_status: string
          commentator_voice_style: string | null
          created_at: string
          entry_amount_label: string | null
          external_away_team_id: string | null
          external_away_team_name: string | null
          external_game_id: string | null
          external_home_team_id: string | null
          external_home_team_name: string | null
          external_provider: string | null
          game_clock: string | null
          game_date_time: string | null
          game_status: string | null
          heygen_avatar_id: string | null
          heygen_final_requested_at: string | null
          heygen_intro_enabled: boolean
          heygen_reactions_enabled: boolean
          heygen_video_id: string | null
          heygen_video_status: string | null
          heygen_video_url: string | null
          heygen_voice_id: string | null
          home_axis: number[]
          home_score: number
          home_team: string
          host_id: string
          id: string
          invite_code: string
          last_score_sync_at: string | null
          last_score_sync_error: string | null
          max_squares_per_user: number
          name: string
          period: number | null
          prize_description: string | null
          prize_enabled: boolean
          prize_timing: string | null
          prize_type: string | null
          quarter: number
          randomization_minutes_before_kickoff: number
          randomization_version: number
          randomized_at: string | null
          randomized_by: string | null
          requires_age_verification: boolean
          scheduled_randomization_at: string | null
          score_source: string
          share_token: string
          sport: string
          status: Database["public"]["Enums"]["game_status"]
        }
        ComputedFields: never
        Insert: {
          assignment_mode?: string
          auto_sync_enabled?: boolean
          away_axis?: number[]
          away_score?: number
          away_team: string
          board_locked?: boolean
          board_randomized?: boolean
          branding_background?: string | null
          branding_claimed_color?: string | null
          branding_company_name?: string | null
          branding_enabled?: boolean
          branding_logo_url?: string | null
          branding_primary?: string | null
          branding_secondary?: string | null
          branding_square_style?: string
          branding_winning_color?: string | null
          clock?: string
          commentator_catchphrases?: string | null
          commentator_enabled?: boolean
          commentator_intro_script?: string | null
          commentator_last_spoken_at?: string | null
          commentator_latest_audio_url?: string | null
          commentator_latest_text?: string | null
          commentator_name?: string | null
          commentator_personality?: string | null
          commentator_status?: string
          commentator_voice_style?: string | null
          created_at?: string
          entry_amount_label?: string | null
          external_away_team_id?: string | null
          external_away_team_name?: string | null
          external_game_id?: string | null
          external_home_team_id?: string | null
          external_home_team_name?: string | null
          external_provider?: string | null
          game_clock?: string | null
          game_date_time?: string | null
          game_status?: string | null
          heygen_avatar_id?: string | null
          heygen_final_requested_at?: string | null
          heygen_intro_enabled?: boolean
          heygen_reactions_enabled?: boolean
          heygen_video_id?: string | null
          heygen_video_status?: string | null
          heygen_video_url?: string | null
          heygen_voice_id?: string | null
          home_axis?: number[]
          home_score?: number
          home_team: string
          host_id: string
          id?: string
          invite_code: string
          last_score_sync_at?: string | null
          last_score_sync_error?: string | null
          max_squares_per_user?: number
          name: string
          period?: number | null
          prize_description?: string | null
          prize_enabled?: boolean
          prize_timing?: string | null
          prize_type?: string | null
          quarter?: number
          randomization_minutes_before_kickoff?: number
          randomization_version?: number
          randomized_at?: string | null
          randomized_by?: string | null
          requires_age_verification?: boolean
          scheduled_randomization_at?: string | null
          score_source?: string
          share_token?: string
          sport?: string
          status?: Database["public"]["Enums"]["game_status"]
        }
        Update: {
          assignment_mode?: string
          auto_sync_enabled?: boolean
          away_axis?: number[]
          away_score?: number
          away_team?: string
          board_locked?: boolean
          board_randomized?: boolean
          branding_background?: string | null
          branding_claimed_color?: string | null
          branding_company_name?: string | null
          branding_enabled?: boolean
          branding_logo_url?: string | null
          branding_primary?: string | null
          branding_secondary?: string | null
          branding_square_style?: string
          branding_winning_color?: string | null
          clock?: string
          commentator_catchphrases?: string | null
          commentator_enabled?: boolean
          commentator_intro_script?: string | null
          commentator_last_spoken_at?: string | null
          commentator_latest_audio_url?: string | null
          commentator_latest_text?: string | null
          commentator_name?: string | null
          commentator_personality?: string | null
          commentator_status?: string
          commentator_voice_style?: string | null
          created_at?: string
          entry_amount_label?: string | null
          external_away_team_id?: string | null
          external_away_team_name?: string | null
          external_game_id?: string | null
          external_home_team_id?: string | null
          external_home_team_name?: string | null
          external_provider?: string | null
          game_clock?: string | null
          game_date_time?: string | null
          game_status?: string | null
          heygen_avatar_id?: string | null
          heygen_final_requested_at?: string | null
          heygen_intro_enabled?: boolean
          heygen_reactions_enabled?: boolean
          heygen_video_id?: string | null
          heygen_video_status?: string | null
          heygen_video_url?: string | null
          heygen_voice_id?: string | null
          home_axis?: number[]
          home_score?: number
          home_team?: string
          host_id?: string
          id?: string
          invite_code?: string
          last_score_sync_at?: string | null
          last_score_sync_error?: string | null
          max_squares_per_user?: number
          name?: string
          period?: number | null
          prize_description?: string | null
          prize_enabled?: boolean
          prize_timing?: string | null
          prize_type?: string | null
          quarter?: number
          randomization_minutes_before_kickoff?: number
          randomization_version?: number
          randomized_at?: string | null
          randomized_by?: string | null
          requires_age_verification?: boolean
          scheduled_randomization_at?: string | null
          score_source?: string
          share_token?: string
          sport?: string
          status?: Database["public"]["Enums"]["game_status"]
        }
        Relationships: []
      }
      messages: {
        Row: {
          created_at: string
          display_name: string
          game_id: string
          id: string
          text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          game_id: string
          id?: string
          text: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          game_id?: string
          id?: string
          text?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string
          id: string
          is_guest: boolean
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name: string
          id: string
          is_guest?: boolean
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
          is_guest?: boolean
        }
        Relationships: []
      }
      quarter_results: {
        Row: {
          age_verification_provider: string | null
          age_verification_required: boolean
          age_verification_status: string
          age_verification_submission_id: string | null
          age_verified: boolean
          age_verified_at: string | null
          away_digit: number
          away_score: number
          created_at: string
          game_id: string
          home_digit: number
          home_score: number
          id: string
          is_final: boolean
          prize_claim_status: string
          prize_claimed: boolean
          quarter: number
          winner_name: string | null
          winner_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          age_verification_provider?: string | null
          age_verification_required?: boolean
          age_verification_status?: string
          age_verification_submission_id?: string | null
          age_verified?: boolean
          age_verified_at?: string | null
          away_digit: number
          away_score: number
          created_at?: string
          game_id: string
          home_digit: number
          home_score: number
          id?: string
          is_final?: boolean
          prize_claim_status?: string
          prize_claimed?: boolean
          quarter: number
          winner_name?: string | null
          winner_user_id?: string | null
        }
        Update: {
          age_verification_provider?: string | null
          age_verification_required?: boolean
          age_verification_status?: string
          age_verification_submission_id?: string | null
          age_verified?: boolean
          age_verified_at?: string | null
          away_digit?: number
          away_score?: number
          created_at?: string
          game_id?: string
          home_digit?: number
          home_score?: number
          id?: string
          is_final?: boolean
          prize_claim_status?: string
          prize_claimed?: boolean
          quarter?: number
          winner_name?: string | null
          winner_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quarter_results_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      role_audit_log: {
        Row: {
          action: string
          created_at: string
          id: string
          performed_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          performed_by?: string | null
          role: Database["public"]["Enums"]["app_role"]
          target_user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          performed_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          target_user_id?: string
        }
        Relationships: []
      }
      score_drafts: {
        Row: {
          away: string
          clock: string
          game_id: string
          home: string
          id: string
          quarter: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          away?: string
          clock?: string
          game_id: string
          home?: string
          id?: string
          quarter: number
          updated_at?: string
          user_id: string
        }
        Update: {
          away?: string
          clock?: string
          game_id?: string
          home?: string
          id?: string
          quarter?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "score_drafts_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      score_events: {
        Row: {
          away_score: number | null
          created_at: string
          external_game_id: string | null
          game_clock: string | null
          game_id: string
          game_status: string | null
          home_score: number | null
          id: string
          period: number | null
          provider: string
          raw_payload: Json | null
          score_source: string
        }
        ComputedFields: never
        Insert: {
          away_score?: number | null
          created_at?: string
          external_game_id?: string | null
          game_clock?: string | null
          game_id: string
          game_status?: string | null
          home_score?: number | null
          id?: string
          period?: number | null
          provider: string
          raw_payload?: Json | null
          score_source?: string
        }
        Update: {
          away_score?: number | null
          created_at?: string
          external_game_id?: string | null
          game_clock?: string | null
          game_id?: string
          game_status?: string | null
          home_score?: number | null
          id?: string
          period?: number | null
          provider?: string
          raw_payload?: Json | null
          score_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "score_events_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      squares: {
        Row: {
          col: number
          created_at: string
          game_id: string
          id: string
          owner_id: string | null
          owner_name: string | null
          row: number
        }
        ComputedFields: never
        Insert: {
          col: number
          created_at?: string
          game_id: string
          id?: string
          owner_id?: string | null
          owner_name?: string | null
          row: number
        }
        Update: {
          col?: number
          created_at?: string
          game_id?: string
          id?: string
          owner_id?: string | null
          owner_name?: string | null
          row?: number
        }
        Relationships: [
          {
            foreignKeyName: "squares_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      venues: {
        Row: {
          active: boolean
          created_at: string
          founder_edge: boolean
          founder_edge_position: number | null
          id: string
          monthly_price: number
          owner_user_id: string
          plan_name: string
          venue_name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          founder_edge?: boolean
          founder_edge_position?: number | null
          id?: string
          monthly_price?: number
          owner_user_id: string
          plan_name?: string
          venue_name: string
        }
        Update: {
          active?: boolean
          created_at?: string
          founder_edge?: boolean
          founder_edge_position?: number | null
          id?: string
          monthly_price?: number
          owner_user_id?: string
          plan_name?: string
          venue_name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      finalize_nfl_board: {
        Args: { p_actor?: string; p_game_id: string; p_source?: string }
        Returns: Json
      }
      reset_nfl_board: {
        Args: { p_actor?: string; p_game_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "user" | "host"
      game_status: "lobby" | "locked" | "live" | "completed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin", "admin", "user", "host"],
      game_status: ["lobby", "locked", "live", "completed"],
    },
  },
} as const
