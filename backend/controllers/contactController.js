import Contact from '../models/Contact.js';

// @desc    Get all contacts
// @route   GET /api/contacts
const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .populate('postedBy', 'name email');
    res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
};

// @desc    Create contact
// @route   POST /api/contacts
const createContact = async (req, res, next) => {
  try {
    const { location, phone, email, socialLinks } = req.body;

    if (!location || !phone || !email) {
      return res.status(400).json({ message: 'Location, phone, and email are required' });
    }

    const contact = await Contact.create({
      location,
      phone,
      email,
      socialLinks: socialLinks || {},
      postedBy: req.user._id,
    });

    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
};

// @desc    Update contact
// @route   PUT /api/contacts/:id
const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete contact
// @route   DELETE /api/contacts/:id
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Contact deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export { getContacts, createContact, updateContact, deleteContact };
