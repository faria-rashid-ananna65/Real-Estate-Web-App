import imagekit from '../utils/imagekit.js';

const UPLOAD_FOLDER = '/sweethome';

const sendToImageKit = async ({ originalname, buffer }) => {
  // Prefix with timestamp to avoid filename collisions in ImageKit
  const safeName = originalname.replace(/\s+/g, '-');
  const fileName = `${Date.now()}-${safeName}`;

  const uploaded = await imagekit.upload({
    file: buffer,
    fileName,
    folder: UPLOAD_FOLDER,
  });

  return {
    url: uploaded.url,
    fileId: uploaded.fileId,
    name: uploaded.name,
  };
};

const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }

    const result = await sendToImageKit(req.file);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const uploadMultiple = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files provided' });
    }

    const files = await Promise.all(req.files.map(sendToImageKit));
    res.status(200).json(files);
  } catch (error) {
    next(error);
  }
};

export { uploadFile, uploadMultiple };