import mongoose, { Document, Schema } from 'mongoose';

export interface IPackDetails {
  design1: {
    name: string;
    description: string;
    imageURL: string;
  };
  design2: {
    name: string;
    description: string;
    imageURL: string;
  };
}

export interface IProduct extends Document {
  name: string;
  description: string;
  basePrice: number;
  sizes: Array<{
    size: string;
    price: number;
  }>;
  imageURLs: string[];
  heroImage: string;
  packDetails: IPackDetails;
  colors: string[];
  category: 'sports' | 'work' | 'everyday';
  inStock: boolean;
  featured: boolean;
  adminCreated: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PackDetailsSchema = new Schema<IPackDetails>({
  design1: {
    name: { type: String, required: true },
    description: { type: String, required: true },
    imageURL: { type: String, required: true }
  },
  design2: {
    name: { type: String, required: true },
    description: { type: String, required: true },
    imageURL: { type: String, required: true }
  }
});

const ProductSchema = new Schema<IProduct>({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  basePrice: {
    type: Number,
    required: [true, 'Base price is required'],
    min: [0, 'Price cannot be negative']
  },
  sizes: [{
    size: {
      type: String,
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: [0, 'Price cannot be negative']
    }
  }],
  imageURLs: [{
    type: String,
    required: true
  }],
  heroImage: {
    type: String,
    required: true
  },
  packDetails: {
    type: PackDetailsSchema,
    required: true
  },
  colors: [{
    type: String,
    required: true
  }],
  category: {
    type: String,
    enum: ['sports', 'work', 'everyday'],
    required: true
  },
  inStock: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  adminCreated: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create indexes for better query performance
ProductSchema.index({ category: 1 });
ProductSchema.index({ featured: 1 });
ProductSchema.index({ inStock: 1 });

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
