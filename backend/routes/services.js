import express from 'express'

const router = express.Router()

// Basic services CRUD (categories, listings)
router.get('/categories', (_req, res) => {
  const categories = [
    { id: 'plumbing',     label: 'Plumbing',     icon: '🔧', description: 'Leaks, installations, repairs' },
    { id: 'electrical',   label: 'Electrical',   icon: '⚡', description: 'Wiring, panels, appliances' },
    { id: 'beauty',       label: 'Beauty',       icon: '✂️', description: 'Salon, makeup, spa at home' },
    { id: 'tutoring',     label: 'Tutoring',     icon: '📚', description: 'Academic & skill learning' },
    { id: 'fitness',      label: 'Fitness',      icon: '💪', description: 'Trainer, yoga, nutrition' },
    { id: 'photography',  label: 'Photography',  icon: '📷', description: 'Events, portraits, products' },
    { id: 'cleaning',     label: 'Cleaning',     icon: '🧹', description: 'Home, office, deep clean' },
    { id: 'auto',         label: 'Auto Repair',  icon: '🚗', description: 'Mechanic, detailing, denting' },
    { id: 'interior',     label: 'Interior',     icon: '🏠', description: 'Design, renovation, painting' },
    { id: 'pet-care',     label: 'Pet Care',     icon: '🐾', description: 'Grooming, vet visits, boarding' },
    { id: 'gardening',    label: 'Gardening',    icon: '🌿', description: 'Landscaping, maintenance' },
    { id: 'home-chef',    label: 'Home Chef',    icon: '🍕', description: 'Cooking, meal prep, catering' },
  ]
  res.json({ success: true, data: categories })
})

export default router
