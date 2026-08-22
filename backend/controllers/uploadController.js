import imagekit from '../utils/imagekit.js';

// @desc    Upload file to ImageKit
// @route   POST /api/upload
const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    const { originalname, buffer, mimetype } = req.file;
    const fileName = `${Date.now()}-${originalname}`;

    const response = await imagekit.upload({
      file: buffer,
      fileName,
      folder: '/sweethome',
    });

    res.status(200).json({
      url: response.url,
      fileId: response.fileId,
      name: response.name,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload multiple files
// @route   POST /api/upload/multiple
const uploadMultiple = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files provided' });
    }

    const uploadPromises = req.files.map((file) => {
      const fileName = `${Date.now()}-${file.originalname}`;
      return imagekit.upload({
        file: file.buffer,
        fileName,
        folder: '/sweethome',
      });
    });

    const responses = await Promise.all(uploadPromises);
    const urls = responses.map((r) => ({
      url: r.url,
      fileId: r.fileId,
      name: r.name,
    }));

    res.status(200).json(urls);
  } catch (error) {
    next(error);
  }
};

export { uploadFile, uploadMultiple };
