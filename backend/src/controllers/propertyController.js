import Property from '../models/Property.js';

const getProperties = async (req, res, next) => {
  try {
    const { search, category, location, sort, page = 1, limit = 10 } = req.query;

    const filter = {};
    const trimmedSearch = typeof search === 'string' ? search.trim() : '';
    const trimmedLocation = typeof location === 'string' ? location.trim() : '';

    if (trimmedSearch) {
      filter.$or = [
        { title: { $regex: trimmedSearch, $options: 'i' } },
        { location: { $regex: trimmedSearch, $options: 'i' } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    // Separate search and location filters so both can narrow results when used together
    if (trimmedLocation) {
      filter.location = { $regex: trimmedLocation, $options: 'i' };
    }

    const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Number(limit) || 10);
    const skip = (pageNum - 1) * limitNum;

    const total = await Property.countDocuments(filter);

    const properties = await Property.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate('postedBy', 'name email');

    res.status(200).json({
      properties,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    next(error);
  }
};

const getProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'postedBy',
      'name email'
    );

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.status(200).json(property);
  } catch (error) {
    next(error);
  }
};

const createProperty = async (req, res, next) => {
  try {
    const { title, category, description, location, contact, image, video } = req.body;

    if (!title || !category || !description || !location || !contact || !image) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const property = await Property.create({
      title: title.trim(),
      category,
      description: description.trim(),
      location: location.trim(),
      contact: typeof contact === 'string' ? contact.trim() : contact,
      image,
      video: video || '',
      postedBy: req.user._id,
    });

    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    await property.deleteOne();
    res.status(200).json({ message: 'Property deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
};