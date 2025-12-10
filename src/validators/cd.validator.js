/**
 * CD Validator
 * Validates incoming CD data for POST and PUT requests.
 */

function validateCd(data) {
  const errors = {};

  // Required fields
  if (!data.title || typeof data.title !== "string") {
    errors.title = "Title is required and must be a string.";
  }

  if (!data.artist || typeof data.artist !== "string") {
    errors.artist = "Artist is required and must be a string.";
  }

  if (!data.genre || typeof data.genre !== "string") {
    errors.genre = "Genre is required and must be a string.";
  }

  // Year: required, must be number, between 1900–current year
  const currentYear = new Date().getFullYear();
  if (
    !data.year ||
    typeof data.year !== "number" ||
    data.year < 1900 ||
    data.year > currentYear
  ) {
    errors.year = `Year must be a number between 1900 and ${currentYear}.`;
  }

  return {
    error: Object.keys(errors).length > 0 ? errors : null,
  };
}

module.exports = validateCd;
