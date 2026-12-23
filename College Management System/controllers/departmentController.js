
import Department from '../schema/department.js';

// CREATE DEPARTMENT
export const createDepartment = async (req, res) => {
    try {
        const department = new Department(req.body);
        await department.save();

        res.status(201).json({
            message: 'Department Added Successfully',
            department
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// GET ALL DEPARTMENTS
export const getDepartments = async (req, res) => {
    try {
        const departments = await Department.find();
        res.status(200).json(departments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET DEPARTMENT BY ID
export const getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findById(req.params.id);

        if (!department) {
            return res.status(404).json({
                message: 'Department Not Found'
            });
        }

        res.status(200).json(department);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE DEPARTMENT
export const updateDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!department) {
            return res.status(404).json({
                message: 'Department Not Found'
            });
        }

        res.json({
            message: 'Department Updated Successfully',
            department
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE DEPARTMENT
export const deleteDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndDelete(req.params.id);

        if (!department) {
            return res.status(404).json({
                message: 'Department Not Found'
            });
        }

        res.json({
            message: 'Department Deleted Successfully'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
