type RawSchema = {
  id: string
  name: string
  group?: string
  disabled?: boolean
  family?: {
    id: string
    name: string
    disabled?: boolean
  }[]
}

import schemas from '@aibuild/rime-worker/schemas.json'

const rawSchemas = schemas as RawSchema[]

export type SchemaOption = {
  id: string
  name: string
  group?: string
}

export const schemaOptions: SchemaOption[] = rawSchemas.flatMap(schema => {
  if (schema.disabled) {
    return []
  }
  const options: SchemaOption[] = [{
    id: schema.id,
    name: schema.name,
    group: schema.group
  }]
  if (schema.family) {
    options.push(...schema.family.filter(member => !member.disabled).map(member => ({
      id: member.id,
      name: member.name,
      group: schema.group
    })))
  }
  return options
})

export const defaultSchemaId = schemaOptions[0]?.id ?? 'luna_pinyin'
