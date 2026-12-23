
import Parent from '../schema/parent.js';
export const createParent = async (req, res) => {
    try {
        const parent = new Parent(req.body);
        await parent.save();

        res.status(201).json({
            message: 'Parent Added Successfully',
            parent
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
export const getParents = async (req, res) => {
    try {
        const parents = await Parent.find();

        res.status(200).json(parents);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getParentById = async (req, res) => {
    try {
        const parent = await Parent.findById(req.params.id);

        if (!parent) {
            return res.status(404).json({
                message: 'Parent Not Found'
            });
        }

        res.status(200).json(parent);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
export const updateParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!parent) {
            return res.status(404).json({
                message: 'Parent Not Found'
            });
        }

        res.json({
            message: 'Parent Updated Successfully',
            parent
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndDelete(req.params.id);

        if (!parent) {
            return res.status(404).json({
                message: 'Parent Not Found'
            });
        }

        res.json({
            message: 'Parent Deleted Successfully'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
