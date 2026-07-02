// This file defines the database schemas and model interfaces.
// You can integrate Drizzle ORM, Prisma, or Firestore mappings here.

import { Company, Review } from '../../shared/types';

export interface DBCompanyTable extends Company {
  created_at: string;
  updated_at: string;
}

export interface DBReviewTable extends Review {
  created_at: string;
}
