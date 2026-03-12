const fs = require("fs")
const chunkText = require("./chunker")

const text = fs.readFileSync("document.txt","utf8")

const chunks = chunkText(text,50,10)

console.log(chunks)