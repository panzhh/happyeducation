// Photo numbers match the files in public/gallery and public/gallery/thumbs.
const ids = [
  91, 92,
  3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
  20, 21, 24, 25, 28, 29, 31, 33, 35, 36, 37, 38, 39, 40, 41, 42,
  43, 44, 46, 47, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58, 60, 61,
  62, 64, 65, 66, 67, 68, 69, 70, 71, 75, 76, 78, 79, 80, 85, 90,
]

// Landscape photos take two columns in the grid.
const wide = new Set([3, 7, 9, 10, 13, 35, 54, 76, 85, 91])

export const photos = ids.map((id) => ({
  id,
  src: `/gallery/${id}.jpg`,
  thumb: `/gallery/thumbs/${id}.jpg`,
  wide: wide.has(id),
}))
