export type Project = {
  slug: string
  number: string
  organization: string
  category: string
  title: string
  description: string
  tags: string[]
  repository?: string
  /** Hidden from the work index until it has content. */
  draft?: boolean
}

export type ProjectEvidenceItem = {
  label: string
  url: string
}

export type ProjectDetails = {
  focus: string
  highlights?: string[]
  evidence?: ProjectEvidenceItem[]
}
