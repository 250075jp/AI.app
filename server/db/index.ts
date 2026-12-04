import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { createClient } from '@libsql/client'
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql'
import * as schema from './schema'

let dbInstance: LibSQLDatabase<typeof schema> | null = null

export function useDb() {
  if (dbInstance) {
    return dbInstance
  }

  const config = useRuntimeConfig()
  const dbUrl = config.databaseUrl || 'file:./data/app.db'

  if (dbUrl.startsWith('file:') && dbUrl !== 'file::memory:') {
    const filePath = dbUrl.slice('file:'.length)
    mkdirSync(dirname(filePath), { recursive: true })
  }

  const client = createClient({ url: dbUrl })
  dbInstance = drizzle(client, { schema })
  return dbInstance
}
