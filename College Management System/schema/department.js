import mongoose from 'mongoose';

const DepartmentSchema = new mongoose.Schema({
    departmentName: { type: String, required: true, trim: true },
    departmentCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
    hod: { type: String, required: true, trim: true },
    totalStudents: { type: Number, required: true, min: 0 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model('Department', DepartmentSchema);
