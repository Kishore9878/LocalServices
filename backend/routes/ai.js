import express from 'express'
import { protect } from '../middleware/auth.js'
import OpenAI from 'openai'

const router = express.Router()

// Lazy init — validates key only when an AI route is actually called
let _openai
const ai = () => {
  if (!_openai) _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  return _openai
}

// POST /api/ai/recommend — AI service recommendations
router.post('/recommend', protect, async (req, res, next) => {
  try {
    const { query, budget, location } = req.body
    const completion = await ai().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: "You are LocalAI Connect's recommendation engine. Suggest local service professionals based on the user's query. Respond with JSON." },
        { role: 'user', content: `Query: "${query}"\nBudget: ${budget}\nLocation: ${location}\n\nSuggest top 3 service types and what to look for in a provider.` },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 500,
    })
    const result = JSON.parse(completion.choices[0].message.content)
    res.json({ success: true, data: result })
  } catch (err) { next(err) }
})

// POST /api/ai/price-estimate — AI price estimator
router.post('/price-estimate', protect, async (req, res, next) => {
  try {
    const { description, category, city } = req.body
    const completion = await ai().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a pricing expert for local services in India. Provide price estimates in INR as JSON.' },
        { role: 'user', content: `Service: ${category}\nIssue: "${description}"\nCity: ${city}\n\nProvide: minPrice, maxPrice, estimatedDuration (hours), complexity (low/medium/high)` },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 300,
    })
    const result = JSON.parse(completion.choices[0].message.content)
    res.json({ success: true, data: result })
  } catch (err) { next(err) }
})

// POST /api/ai/chat — AI booking assistant
router.post('/chat', protect, async (req, res, next) => {
  try {
    const { messages: history, message } = req.body
    const completion = await ai().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: "You are LocalAI Connect's helpful assistant. Help users find and book local services. Be concise, friendly, and helpful." },
        ...(history || []),
        { role: 'user', content: message },
      ],
      max_tokens: 400,
    })
    res.json({ success: true, reply: completion.choices[0].message.content })
  } catch (err) { next(err) }
})

// POST /api/ai/summarize-reviews — AI review summarization
router.post('/summarize-reviews', async (req, res, next) => {
  try {
    const { reviews, providerName } = req.body
    const reviewTexts = reviews.map((r, i) => `${i + 1}. (${r.rating}★) "${r.comment}"`).join('\n')
    const completion = await ai().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Summarize customer reviews for a local service provider. Return JSON with strengths, weaknesses, reliabilityScore (1-10), and summary.' },
        { role: 'user', content: `Provider: ${providerName}\nReviews:\n${reviewTexts}` },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 400,
    })
    const result = JSON.parse(completion.choices[0].message.content)
    res.json({ success: true, data: result })
  } catch (err) { next(err) }
})

export default router
