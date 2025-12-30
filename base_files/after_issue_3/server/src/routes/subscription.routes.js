import express from 'express';
import {
  createSubscription,
  getSubscriptions,
} from '../controllers/subscription.controller.js';

import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';

const router = express.Router();

router.post('/', ClerkExpressRequireAuth(), createSubscription);
router.get('/', ClerkExpressRequireAuth(), getSubscriptions);

export default router;
