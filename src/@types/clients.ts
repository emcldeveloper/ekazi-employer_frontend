// Row returned by GET /recruiter/employers
export type RecruiterClientListItem = {
  id: number;
  client_name: string;
  first_name: string | null;
  middle_name: string | null;
  last_name: string | null;
  client_type: string | null;
  created_at: string;
  recruiter_id: number;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type ClientJobsFilters = {
  clientId: number;
  page?: number;
  limit?: number;
  search?: string;
};

export type RecruiterClientListResponse = {
  success: boolean;
  message: string;
  data: RecruiterClientListItem[];
  pagination: Pagination;
};

export type RecruiterClient = {
  id: number;
  name?: string;
  client_name?: string;
  email?: string;
  phone?: string;
  first_name?: string;
  middle_name?: string;
  last_name?: string;
  type?: number;
  client_type?: string;
  additional_info?: string;
  description?: string | { text?: string } | null;
  tin?: string;
  business?: string;
  type_id?: number;
  industry_id?: number;
  company_size_id?: number;
  founded_year?: string;
  country_id?: number;
  region_id?: number;
  sub_location?: string;
  location_notes?: string;
  website?: string;
  extra_communication?: string;
  fax?: string;
  attachment?: string;
  logo?: string;
  is_verified?: number | boolean;
  created_at?: string;

  // Relations the details endpoint may include
  industry?: NamedRelation | null;
  company_size?: NamedRelation | null;
  company_type?: { id: number; type_name?: string; name?: string } | null;
  country?: NamedRelation | null;
  region?: NamedRelation | null;
  address?: {
    region_id?: number;
    region?: NamedRelation | null;
    sub_location?: string;
    location_notes?: string;
    website?: string;
    extra_communication?: string;
  } | null;
};

type NamedRelation = {
  id: number;
  name: string;
};

export type CreateClientPayload = {
  // Contact person
  email: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  phone: string;

  // Company
  name: string;
  type?: number;
  client_type?: string;
  additional_info?: string;
  description?: string;
  tin?: string;
  business?: string;
  type_id?: number;
  industry_id?: number;
  company_size_id?: number;
  founded_year?: string; // ISO date string

  // Address
  country_id?: number;
  region_id?: number;
  sub_location?: string;
  location_notes?: string;

  // Company contact
  website?: string;
  extra_communication?: string;
  fax?: string;
  attachment?: string;

  /** Newly selected logo image. Sending one makes the request multipart. */
  logo?: File;
};

// The file input holds a FileList; the payload carries the single file.
export type ClientFormValues = Omit<CreateClientPayload, "logo"> & {
  logo?: FileList;
};

// Optional fields may be sent as null to clear them on update.
export type UpdateClientPayload = {
  [K in keyof CreateClientPayload]: undefined extends CreateClientPayload[K]
    ? CreateClientPayload[K] | null
    : CreateClientPayload[K];
};
