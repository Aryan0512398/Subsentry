import { Subscription } from '../models/Subscription.js';

export const createSubscription = async (req, res) => {
  try {
    const userId = req.auth.userId; // from Clerk

    const { name, amount, billingCycle, renewalDate, isTrial, source } = req.body;

    if (!name || !amount || !billingCycle || !renewalDate) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      });
    }

    const subscription = await Subscription.create({
      userId,
      name,
      amount,
      billingCycle,
      renewalDate,
      isTrial,
      source,
    });

    return res.status(201).json({
      success: true,
      data: subscription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getSubscriptions = async (req, res) => {
  try {
    const userId = req.auth.userId;

    const subscriptions = await Subscription.find({ userId });

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
