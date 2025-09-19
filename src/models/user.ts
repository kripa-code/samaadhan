import mongoose = require('mongoose');

export interface IUser extends mongoose.Document {
  email: string;
  password: string;
  role: 'citizen' | 'contractor' | 'admin';
  verified: boolean;
}

const userSchema = new mongoose.Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['citizen', 'contractor', 'admin'], required: true },
  verified: { type: Boolean, default: false },
});

module.exports = mongoose.model<IUser>('User', userSchema);
