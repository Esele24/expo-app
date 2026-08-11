// /** The shape of an enquiry, defined once. Mirrors `enquiries` in schema.sql. */
// export type Enquiry = {
//   id: string;
//   received_at: string; // ISO 8601, straight from Postgres timestamptz
//   name: string;
//   email: string;
//   phone: string;
//   message: string;
//   source: string;
//   replied: boolean;
//   replied_at: string | null;
// };

// export type EnquiryFilter = 'all' | 'new' | 'done';
