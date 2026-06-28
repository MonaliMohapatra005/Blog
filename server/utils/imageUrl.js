// Convert stored file name to a URL the React client can request.
// We expose /uploads statically from server/index.js.
module.exports = function imageUrl(filename) {
  if (!filename) return '';
  // If filename already looks like a URL/path, keep it.
  if (filename.startsWith('http://') || filename.startsWith('https://') || filename.startsWith('/')) {
    return filename;
  }
  return `/uploads/${filename}`;
};

