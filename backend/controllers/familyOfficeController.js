const FamilyOffice = require('../models/FamilyOffice');

const getFamilyOffices = async (req, res) => {
  try {
    const familyOffices = await FamilyOffice.find({ founder: req.user.id });
    res.status(200).json({ success: true, data: familyOffices });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFamilyOfficeById = async (req, res) => {
  try {
    const familyOffice = await FamilyOffice.findById(req.params.id);
    if (!familyOffice) {
      return res.status(404).json({ message: 'Family office not found' });
    }
    res.status(200).json({ success: true, data: familyOffice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createFamilyOffice = async (req, res) => {
  try {
    req.body.founder = req.user.id;
    const familyOffice = await FamilyOffice.create(req.body);
    res.status(201).json({ success: true, data: familyOffice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateFamilyOffice = async (req, res) => {
  try {
    const familyOffice = await FamilyOffice.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!familyOffice) {
      return res.status(404).json({ message: 'Family office not found' });
    }
    res.status(200).json({ success: true, data: familyOffice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteFamilyOffice = async (req, res) => {
  try {
    const familyOffice = await FamilyOffice.findByIdAndDelete(req.params.id);
    if (!familyOffice) {
      return res.status(404).json({ message: 'Family office not found' });
    }
    res.status(200).json({ success: true, message: 'Family office deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFamilyOffices, getFamilyOfficeById, createFamilyOffice, updateFamilyOffice, deleteFamilyOffice };
