/**
 * Calculates the Authenticity Score based on likes and dislikes.
 * Formula: (Likes / (Likes + Dislikes)) * 100
 * @param {number} likes 
 * @param {number} dislikes 
 * @returns {number} Percentage score (0-100)
 */
exports.calculateAuthenticityScore = (likes, dislikes) => {
  const total = likes + dislikes;
  if (total === 0) return 100; // Default to 100% for no feedback
  return parseFloat(((likes / total) * 100).toFixed(1));
};
