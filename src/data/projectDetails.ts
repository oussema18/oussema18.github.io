import type { ProjectDetails } from '../types/project'

export const projectDetails: Partial<Record<string, ProjectDetails>> = {
  'explainable-oring-classification': {
    focus:
      'Damaged sealing rings have to be detected reliably, and engineers need to see why a model calls a ring damaged. In my master’s thesis at Fraunhofer LBF I trained image classifiers for O-ring damage and used explainable AI to show which image regions drive each decision.',
    highlights: [
      'Trained computer vision models for O-ring damage classification on histogram-calibrated image data.',
      'Applied explainable AI methods to interpret the image regions behind the classifier’s decisions.',
      'Added an anomaly detection module that isolates damaged regions before classification.',
      'Built a multimodal model that combines the images with the O-rings’ physical dimensions.',
    ],
    evidence: [
      {
        label: 'Explainable AI for Damage Classification of Elastomers Using Sealing Rings as an Example (KGK, May 2026, first author)',
        url: 'https://www.kgk-rubberpoint.de/heftarchiv/epaper/6ab4d70b05a83/',
      },
    ],
  },
  'user-review': {
    focus:
      'Periodic user reviews check that every user has the trainings and permissions their role requires. The dashboard flags users where a required role training or permission is missing, so reviewers can follow up on exactly those cases instead of checking everyone by hand.',
  },
}
