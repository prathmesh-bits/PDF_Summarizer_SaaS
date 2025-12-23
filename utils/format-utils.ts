// utils/formatFilenameAsTitle.ts
export function formatFilenameAsTitle(filename: string): string {
  if (!filename) return "";

  // 1️⃣ Remove file extension
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");

  // 2️⃣ Replace underscores & hyphens with spaces
  const withSpaces = nameWithoutExt.replace(/[_\-]+/g, " ");

  // 3️⃣ Remove extra non-alphanumeric chars (except spaces)
  const cleaned = withSpaces.replace(/[^a-zA-Z0-9\s]+/g, "");

  // 4️⃣ Collapse multiple spaces into one
  const singleSpaced = cleaned.replace(/\s+/g, " ").trim();

  // 5️⃣ Capitalize each word
  const titleCased = singleSpaced
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

  return titleCased;
}
