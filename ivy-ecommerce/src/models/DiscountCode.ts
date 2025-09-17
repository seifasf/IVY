import mongoose, { Document, Schema } from 'mongoose';

export interface IDiscountCode extends Document {
  code: string;
  description: string;
  percentage: number;
  isActive: boolean;
  usageLimit?: number;
  usedCount: number;
  validFrom: Date;
  validUntil: Date;
  createdAt: Date;
  updatedAt: Date;
}

const DiscountCodeSchema = new Schema<IDiscountCode>({
  code: {
    type: String,
    required: [true, 'Discount code is required'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [20, 'Code cannot exceed 20 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [200, 'Description cannot exceed 200 characters']
  },
  percentage: {
    type: Number,
    required: [true, 'Percentage is required'],
    min: [1, 'Percentage must be at least 1%'],
    max: [100, 'Percentage cannot exceed 100%']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  usageLimit: {
    type: Number,
    min: [1, 'Usage limit must be at least 1']
  },
  usedCount: {
    type: Number,
    default: 0
  },
  validFrom: {
    type: Date,
    default: Date.now
  },
  validUntil: {
    type: Date,
    required: [true, 'Valid until date is required']
  }
}, {
  timestamps: true
});

// Create indexes for better query performance
DiscountCodeSchema.index({ code: 1 });
DiscountCodeSchema.index({ isActive: 1 });
DiscountCodeSchema.index({ validUntil: 1 });

export default mongoose.models.DiscountCode || mongoose.model<IDiscountCode>('DiscountCode', DiscountCodeSchema);
