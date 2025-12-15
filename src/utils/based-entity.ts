export abstract class BaseEntity {
  id?: string;
  enabled?: boolean;
  createdBy?: string;
  updatedBy?: string;
  createdAt?: Date;
  updatedAt?: Date;
  version?: number;
}
