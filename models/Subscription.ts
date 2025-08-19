import mongoose from 'mongoose';

const SubscriptionSchema = new mongoose.Schema({
  endpoint: { type: String, required: true, unique: true },
  expirationTime: { type: Date, default: null },
  keys: {
    p256dh: String,
    auth: String
  }
});

export default mongoose.models.Subscription || mongoose.model('Subscription', SubscriptionSchema);
