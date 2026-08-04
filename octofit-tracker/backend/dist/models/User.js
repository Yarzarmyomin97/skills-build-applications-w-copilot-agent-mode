import { Schema, model } from 'mongoose';
const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, required: true, enum: ['admin', 'athlete', 'coach'] },
}, { timestamps: true });
const User = model('User', UserSchema, 'users');
export default User;
