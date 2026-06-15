import { ChatOpenAI } from '@langchain/openai'
import dotenv from 'dotenv'

dotenv.config()
const model = new ChatOpenAI({
  modelName: 'deepseek-v4-pro',
  apiKey: process.env.OPENAI_API_KEY,
  configuration: {
    baseURL: process.env.OPENAI_BASE_URL,
  },
})

const response = await model.invoke('介绍下自己')
console.log(response.content)
