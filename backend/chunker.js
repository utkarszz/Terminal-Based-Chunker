function chunkText(text, chunkSize = 50, overlap =10) {
  const words =text.split(" ");
  const chunks = [];
  let start = 0;

  while(start < words.length) {
    const end = start + chunkSize;
    const chunk = words.slice(start, end).join(" ");
    chunks.push(chunk);
    start += chunkSize - overlap; // Move the start index forward, accounting for overlap
  }
  return chunks;
}
module.exports =  chunkText ;