export enum tokenType {
  acc_token = 'access_token',
  ref_token = 'refresh_token',
}

export enum tokenExpiration {
  oneday = '1d',
  sevenday = '7d',
}

export enum userRoles {
  lab = 'lab',
  clinic = 'clinic',
  hospital = 'hospital',
  patient = 'patient',
}

export enum OrgTypeEnum {
  LAB = 'lab',
  CLINIC = 'clinic',
  HOSPITAL = 'hospital',
}

export enum AppointmentTypeEnum {
  // ONLINE = 'online',
  // OFFLINE = 'offline',
  // LAB = 'lab',
  CONSULTATION = 'consultation',
  DIAGNOSTIC = 'diagnostic',
  FOLLOUP = 'follow_up',
}

export enum AppointmentStatusEnum {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum PaymentStatusEnum {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}
