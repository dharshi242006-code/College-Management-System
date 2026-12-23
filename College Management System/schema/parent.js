
import mongoose from 'mongoose';

const parentSchema = new mongoose.Schema({
    parentName: {
        type: String,
        required: true
    },

    studentRollNo: {
        type: String,
        required: true
    },

    relationship: {
        type: String,
        enum: ['Father', 'Mother', 'Guardian'],
        required: true
    },

    email: {
        type: String
    },

    phone: {
        type: String,
        required: true
    },

    occupation: {
        type: String
    },

    address: {
        type: String
    }

}, { timestamps: true });

const Parent = mongoose.model('Parent', parentSchema);

export default Parent;
