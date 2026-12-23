
import Staff from '../schema/Staff.js';

// CREATE STAFF
export const createStaff = async (req, res) => {
    try {
        const staff = new Staff(req.body);
        await staff.save();

        res.status(201).json({
            message: 'Staff Added Successfully',
            staff
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// GET ALL STAFF
export const getStaff = async (req, res) => {
    try {
        const staff = await Staff.find().populate("department", "departmentName departmentCode");
        res.status(200).json(staff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET STAFF BY ID
export const getStaffById = async (req, res) => {
    try {
        const staff = await Staff.findById(req.params.id).populate("department", "departmentName departmentCode");

        if (!staff) {
            return res.status(404).json({
                message: 'Staff Not Found'
            });
        }

        res.status(200).json(staff);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE STAFF
export const updateStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!staff) {
            return res.status(404).json({
                message: 'Staff Not Found'
            });
        }

        res.json({
            message: 'Staff Updated Successfully',
            staff
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE STAFF
export const deleteStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndDelete(req.params.id);

        if (!staff) {
            return res.status(404).json({
                message: 'Staff Not Found'
            });
        }

        res.json({
            message: 'Staff Deleted Successfully'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
