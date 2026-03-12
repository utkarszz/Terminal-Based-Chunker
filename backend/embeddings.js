const axios = require("axios")

async function getEmbedding(text){

  const response = await axios.post(
    "https://api-inference.huggingface.co/pipeline/feature-extraction/sentence-transformers/all-MiniLM-L6-v2",
    text,
    {
      headers:{
        Authorization:`Bearer ${process.env.HF_TOKEN}`,
        "Content-Type":"application/json"
      }
    }
  )

  return response.data[0]

}

module.exports = getEmbedding