import { getPayload } from 'payload'
import config from '../payload.config'
import * as dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load environment variables from .env.local
dotenv.config({
    path: path.resolve(__dirname, '../.env.local'),
})

async function run() {
    console.log('--- Media Regeneration Script ---')
    console.log('Initializing Payload...')

    const payload = await getPayload({ config })

    console.log('Fetching media items...')
    const media = await payload.find({
        collection: 'media',
        limit: 0,
        depth: 0,
    })

    console.log(`Found ${media.docs.length} media items.`)

    const toProcess = media.docs.filter((doc) => doc.mimeType !== 'image/webp')
    console.log(`Items to convert: ${toProcess.length}`)

    for (const doc of toProcess) {
        console.log(`\nProcessing: ${doc.filename} (ID: ${doc.id})`)
        console.log(`Current MimeType: ${doc.mimeType}`)

        try {
            let fileUrl = doc.url

            // Handle relative URLs
            if (fileUrl && fileUrl.startsWith('/')) {
                const domain = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
                fileUrl = `${domain}${fileUrl}`
            }

            if (!fileUrl) {
                console.warn(`[Warning] No URL found for ${doc.filename}, skipping.`)
                continue
            }

            console.log(`Downloading from ${fileUrl}...`)
            const response = await fetch(fileUrl)

            if (!response.ok) {
                console.error(`[Error] Failed to download ${doc.filename}: ${response.statusText}`)
                continue
            }

            const arrayBuffer = await response.arrayBuffer()
            const buffer = Buffer.from(arrayBuffer)

            console.log(`Re-uploading and triggering conversion...`)

            // Update with the same file content - this triggers Sharp processing
            const updated = await payload.update({
                collection: 'media',
                id: doc.id as string,
                data: {}, // Keep existing metadata (alt, etc.)
                file: {
                    data: buffer,
                    name: doc.filename as string,
                    mimetype: doc.mimeType as string,
                    size: buffer.length,
                },
            })

            // @ts-ignore
            console.log(`[Success] ${doc.filename} converted to ${updated.mimeType}`)
        } catch (err) {
            console.error(`[Error] Failed to process ${doc.filename}:`, err)
        }
    }

    console.log('\n--- All processing complete ---')
    process.exit(0)
}

run().catch((err) => {
    console.error('Fatal Script Error:', err)
    process.exit(1)
})
