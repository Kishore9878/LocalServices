import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

async function fixIndexes() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')

    const db = mongoose.connection.db
    const coll = db.collection('providers')

    const indexes = await coll.indexes()
    console.log('Existing indexes:', indexes.map(i => i.name))

    for (const idx of indexes) {
      if (idx.name !== '_id_') {
        try {
          await coll.dropIndex(idx.name)
          console.log('✅ Dropped index:', idx.name)
        } catch (e) {
          console.log('⚠️  Skip:', idx.name, '-', e.message)
        }
      }
    }

    console.log('All old indexes dropped. Mongoose will recreate correct ones on next server start.')
    process.exit(0)
  } catch (err) {
    console.error('Error:', err.message)
    process.exit(1)
  }
}

fixIndexes()
