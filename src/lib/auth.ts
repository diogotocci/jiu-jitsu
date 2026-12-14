import 'server-only';
import { getDb } from '../db/client';
import { createAuth } from './create-auth';

export const auth = createAuth(getDb());
