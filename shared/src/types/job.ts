import { z } from 'zod';

// Enums
export enum JobStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  CLOSED = 'closed',
  CANCELLED = 'cancelled'
}

export enum JobType {
  ONE_TIME = 'one_time',
  RECURRING = 'recurring',
  TEMPORARY = 'temporary'
}

export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn'
}

export enum MissionStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress', 
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show'
}

export enum PaymentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  PAID = 'paid',
  DISPUTED = 'disputed'
}

// Schémas Zod
export const LocationSchema = z.object({
  street: z.string(),
  city: z.string(),
  postalCode: z.string(),
  country: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional()
});

export const RequirementsSchema = z.object({
  minimumAge: z.number().min(16).optional(),
  languages: z.array(z.object({
    code: z.string(),
    level: z.enum(['basic', 'intermediate', 'advanced', 'native'])
  })).optional(),
  skills: z.array(z.string()).optional(),
  education: z.enum(['none', 'highschool', 'bachelor', 'master', 'phd']).optional(),
  experience: z.object({
    required: z.boolean(),
    years: z.number().min(0).optional(),
    description: z.string().optional()
  }).optional(),
  documents: z.array(z.enum(['id_card', 'work_permit', 'student_card'])).optional(),
  physicalRequirements: z.string().optional()
});

export const JobSchema = z.object({
  id: z.string().uuid(),
  employerId: z.string().uuid(),
  title: z.string().min(1),
  description: z.string().min(1),
  sector: z.string(),
  category: z.string(),
  type: z.nativeEnum(JobType),
  status: z.nativeEnum(JobStatus),
  location: LocationSchema,
  requirements: RequirementsSchema.optional(),
  schedule: z.object({
    startDate: z.date(),
    endDate: z.date().optional(),
    timeSlots: z.array(z.object({
      dayOfWeek: z.number().min(0).max(6), // 0=Sunday
      startTime: z.string(), // HH:mm format
      endTime: z.string(),
      duration: z.number() // en minutes
    })),
    isFlexible: z.boolean().default(false),
    recurring: z.object({
      frequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
      interval: z.number().optional(), // every N days/weeks/months
      endDate: z.date().optional()
    }).optional()
  }),
  compensation: z.object({
    type: z.enum(['hourly', 'fixed', 'daily']),
    amount: z.number().positive(),
    currency: z.string().default('EUR'),
    bonuses: z.array(z.object({
      type: z.string(),
      amount: z.number(),
      description: z.string()
    })).optional(),
    benefits: z.array(z.string()).optional() // lunch, transport, etc.
  }),
  spotsAvailable: z.number().min(1),
  spotsRemaining: z.number().min(0),
  applicationDeadline: z.date().optional(),
  contactInfo: z.object({
    email: z.string().email().optional(),
    phone: z.string().optional(),
    contactPerson: z.string().optional()
  }).optional(),
  tags: z.array(z.string()).optional(),
  urgency: z.enum(['low', 'medium', 'high']).default('medium'),
  createdAt: z.date(),
  updatedAt: z.date(),
  publishedAt: z.date().optional()
});

export const ApplicationSchema = z.object({
  id: z.string().uuid(),
  jobId: z.string().uuid(),
  candidateId: z.string().uuid(),
  status: z.nativeEnum(ApplicationStatus),
  coverLetter: z.string().optional(),
  availability: z.object({
    preferredTimeSlots: z.array(z.object({
      dayOfWeek: z.number().min(0).max(6),
      startTime: z.string(),
      endTime: z.string()
    })).optional(),
    startDate: z.date().optional(),
    notes: z.string().optional()
  }).optional(),
  appliedAt: z.date(),
  reviewedAt: z.date().optional(),
  reviewedBy: z.string().uuid().optional(),
  rejectionReason: z.string().optional(),
  notes: z.string().optional() // notes internes employeur
});

export const MissionSchema = z.object({
  id: z.string().uuid(),
  jobId: z.string().uuid(),
  candidateId: z.string().uuid(),
  employerId: z.string().uuid(),
  status: z.nativeEnum(MissionStatus),
  scheduledStart: z.date(),
  scheduledEnd: z.date(),
  actualStart: z.date().optional(),
  actualEnd: z.date().optional(),
  location: LocationSchema,
  instructions: z.string().optional(),
  equipmentProvided: z.array(z.string()).optional(),
  equipmentRequired: z.array(z.string()).optional(),
  checkInRequired: z.boolean().default(false),
  checkInLocation: z.object({
    latitude: z.number(),
    longitude: z.number(),
    radius: z.number() // mètres
  }).optional(),
  breaks: z.array(z.object({
    startTime: z.string(),
    duration: z.number(), // minutes
    paid: z.boolean()
  })).optional(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const TimeTrackingSchema = z.object({
  id: z.string().uuid(),
  missionId: z.string().uuid(),
  candidateId: z.string().uuid(),
  date: z.date(),
  startTime: z.string(), // HH:mm
  endTime: z.string(),
  breakDuration: z.number().default(0), // minutes
  totalHours: z.number(),
  hourlyRate: z.number(),
  totalAmount: z.number(),
  description: z.string().optional(),
  candidateNotes: z.string().optional(),
  employerNotes: z.string().optional(),
  status: z.nativeEnum(PaymentStatus),
  submittedAt: z.date(),
  approvedAt: z.date().optional(),
  approvedBy: z.string().uuid().optional(),
  rejectedReason: z.string().optional()
});

export const PaymentSchema = z.object({
  id: z.string().uuid(),
  candidateId: z.string().uuid(),
  employerId: z.string().uuid(),
  timeTrackingIds: z.array(z.string().uuid()),
  period: z.object({
    startDate: z.date(),
    endDate: z.date()
  }),
  grossAmount: z.number(),
  taxes: z.number(),
  netAmount: z.number(),
  currency: z.string().default('EUR'),
  status: z.nativeEnum(PaymentStatus),
  paymentMethod: z.string().optional(),
  transactionId: z.string().optional(),
  paidAt: z.date().optional(),
  createdAt: z.date()
});

// Types TypeScript dérivés
export type Location = z.infer<typeof LocationSchema>;
export type Requirements = z.infer<typeof RequirementsSchema>;
export type Job = z.infer<typeof JobSchema>;
export type Application = z.infer<typeof ApplicationSchema>;
export type Mission = z.infer<typeof MissionSchema>;
export type TimeTracking = z.infer<typeof TimeTrackingSchema>;
export type Payment = z.infer<typeof PaymentSchema>;

// Types pour les requêtes API
export type CreateJobRequest = Omit<Job, 'id' | 'createdAt' | 'updatedAt' | 'publishedAt' | 'spotsRemaining'>;

export type UpdateJobRequest = Partial<Omit<Job, 'id' | 'employerId' | 'createdAt' | 'updatedAt'>>;

export type JobSearchFilters = {
  query?: string;
  location?: {
    city?: string;
    postalCode?: string;
    radius?: number; // km
  };
  sector?: string[];
  category?: string[];
  type?: JobType[];
  compensation?: {
    min?: number;
    max?: number;
    type?: 'hourly' | 'fixed' | 'daily';
  };
  schedule?: {
    startDate?: Date;
    endDate?: Date;
    daysOfWeek?: number[];
    timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night';
  };
  requirements?: {
    experience?: boolean;
    languages?: string[];
    skills?: string[];
  };
  urgency?: ('low' | 'medium' | 'high')[];
  sortBy?: 'relevance' | 'date' | 'compensation' | 'distance';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
};

export type CreateApplicationRequest = Omit<Application, 'id' | 'appliedAt' | 'reviewedAt' | 'reviewedBy' | 'status'>;

export type UpdateApplicationStatusRequest = {
  status: ApplicationStatus;
  rejectionReason?: string;
  notes?: string;
};

export type CreateMissionRequest = Omit<Mission, 'id' | 'createdAt' | 'updatedAt' | 'status'>;

export type UpdateMissionRequest = Partial<Omit<Mission, 'id' | 'jobId' | 'candidateId' | 'employerId' | 'createdAt'>>;

export type SubmitTimeTrackingRequest = Omit<TimeTracking, 'id' | 'submittedAt' | 'approvedAt' | 'approvedBy' | 'status' | 'totalAmount'>;

export type ApproveTimeTrackingRequest = {
  timeTrackingIds: string[];
  employerNotes?: string;
};

export type RejectTimeTrackingRequest = {
  timeTrackingIds: string[];
  rejectedReason: string;
};