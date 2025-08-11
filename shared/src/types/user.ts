import { z } from 'zod';

// Enums
export enum UserRole {
  CANDIDATE = 'candidate',
  EMPLOYER = 'employer',
  ADMIN = 'admin'
}

export enum UserStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  INACTIVE = 'inactive'
}

export enum DocumentType {
  ID_CARD = 'id_card',
  PASSPORT = 'passport',
  STUDENT_CARD = 'student_card',
  WORK_PERMIT = 'work_permit',
  RESIDENCE_PERMIT = 'residence_permit'
}

export enum DocumentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

// Schémas Zod pour validation
export const UserBaseSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  phone: z.string().optional(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.nativeEnum(UserRole),
  status: z.nativeEnum(UserStatus),
  createdAt: z.date(),
  updatedAt: z.date(),
  lastLoginAt: z.date().optional(),
  emailVerified: z.boolean().default(false),
  phoneVerified: z.boolean().default(false)
});

export const DocumentSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  type: z.nativeEnum(DocumentType),
  status: z.nativeEnum(DocumentStatus),
  fileName: z.string(),
  fileUrl: z.string().url(),
  uploadedAt: z.date(),
  verifiedAt: z.date().optional(),
  rejectedReason: z.string().optional()
});

export const CandidateProfileSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  dateOfBirth: z.date(),
  nationality: z.string(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    postalCode: z.string(),
    country: z.string()
  }),
  education: z.object({
    level: z.enum(['highschool', 'bachelor', 'master', 'phd', 'other']),
    field: z.string(),
    institution: z.string(),
    graduationYear: z.number().optional()
  }).optional(),
  skills: z.array(z.string()),
  languages: z.array(z.object({
    code: z.string(), // ISO 639-1
    level: z.enum(['basic', 'intermediate', 'advanced', 'native'])
  })),
  availability: z.object({
    daysOfWeek: z.array(z.number().min(0).max(6)), // 0=Sunday, 6=Saturday
    timeSlots: z.array(z.object({
      start: z.string(), // HH:mm format
      end: z.string()
    }))
  }),
  preferredSectors: z.array(z.string()),
  transportModes: z.array(z.enum(['car', 'public_transport', 'bike', 'walking'])),
  maxCommuteDuration: z.number().optional(), // en minutes
  biography: z.string().optional(),
  profilePictureUrl: z.string().url().optional()
});

export const EmployerProfileSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  companyName: z.string(),
  companyDescription: z.string().optional(),
  sector: z.string(),
  siretNumber: z.string(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    postalCode: z.string(),
    country: z.string()
  }),
  website: z.string().url().optional(),
  logoUrl: z.string().url().optional(),
  contactPerson: z.object({
    firstName: z.string(),
    lastName: z.string(),
    position: z.string(),
    email: z.string().email(),
    phone: z.string().optional()
  }),
  companySize: z.enum(['1-10', '11-50', '51-200', '201-500', '500+']),
  verified: z.boolean().default(false),
  verifiedAt: z.date().optional()
});

// Types TypeScript dérivés
export type UserBase = z.infer<typeof UserBaseSchema>;
export type Document = z.infer<typeof DocumentSchema>;
export type CandidateProfile = z.infer<typeof CandidateProfileSchema>;
export type EmployerProfile = z.infer<typeof EmployerProfileSchema>;

// Types composés
export type Candidate = UserBase & {
  role: UserRole.CANDIDATE;
  profile?: CandidateProfile;
  documents: Document[];
};

export type Employer = UserBase & {
  role: UserRole.EMPLOYER;
  profile?: EmployerProfile;
  documents: Document[];
};

export type User = Candidate | Employer;

// Types pour les requêtes API
export type CreateCandidateRequest = Omit<UserBase, 'id' | 'createdAt' | 'updatedAt' | 'lastLoginAt'> & {
  password: string;
  profile?: Omit<CandidateProfile, 'id' | 'userId'>;
};

export type CreateEmployerRequest = Omit<UserBase, 'id' | 'createdAt' | 'updatedAt' | 'lastLoginAt'> & {
  password: string;
  profile?: Omit<EmployerProfile, 'id' | 'userId'>;
};

export type UpdateProfileRequest = Partial<Omit<CandidateProfile | EmployerProfile, 'id' | 'userId'>>;

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

export type RefreshTokenRequest = {
  refreshToken: string;
};

export type PasswordResetRequest = {
  email: string;
};

export type PasswordResetConfirmRequest = {
  token: string;
  newPassword: string;
};