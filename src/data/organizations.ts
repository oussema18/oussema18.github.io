const logos: Record<string, { file: string; className?: string }> = {
  'PROSTEP AG': { file: 'prostep.png' },
  MaibornWolff: { file: 'maibornwolff.png' },
  'TU Darmstadt': { file: 'tudarmstadt.png' },
  'Fraunhofer LBF': { file: 'fraunhofer.jpg' },
  Merck: { file: 'merck.avif', className: 'h-10' },
}

/** Splits "MaibornWolff / TU Darmstadt" into its organizations. */
export function organizationNames(organization: string) {
  return organization.split('/').map((name) => name.trim())
}

/** "MaibornWolff / TU Darmstadt" → "MaibornWolff and TU Darmstadt". */
export function organizationLabel(organization: string) {
  return organizationNames(organization).join(' and ')
}

export function organizationLogos(organization: string) {
  return organizationNames(organization)
    .filter((name) => name in logos)
    .map((name) => ({
      name,
      src: `${import.meta.env.BASE_URL}images/${logos[name].file}`,
      className: logos[name].className ?? 'h-10',
    }))
}
