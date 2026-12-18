export interface TopicGroup {
  title: string
  topics: string[]
}

export interface TopicSection {
  id: string
  title: string
  description: string
  groups: TopicGroup[]
}

// Topic taxonomy used by the library index and article generator.
export const sections: TopicSection[] = [
  {
    id: 'foundations', title: 'Foundations', description: 'The language of data and statistical thinking.',
    groups: [
      { title: 'Getting started', topics: ['What is biostatistics?', 'Populations and samples', 'Parameters and statistics'] },
      { title: 'Understanding variables', topics: ['Categorical and numerical data', 'Scales of measurement', 'Data quality and coding'] },
      { title: 'Measurement and instruments', topics: ['Validity, reliability and validation of measurement tools'] }
    ]
  },
  {
    id: 'describing-data', title: 'Describing & visualizing data', description: 'Turn observations into useful summaries.',
    groups: [
      { title: 'Descriptive statistics', topics: ['Mean, median and mode', 'Variance and standard deviation', 'Quantiles and the interquartile range'] },
      { title: 'Exploring distributions', topics: ['Frequency tables', 'Histograms and box plots', 'Scatter plots and relationships'] }
    ]
  },
  {
    id: 'probability', title: 'Probability & distributions', description: 'A framework for randomness and uncertainty.',
    groups: [
      { title: 'Probability essentials', topics: ['Probability rules', 'Conditional probability and independence', 'Bayes’ theorem'] },
      { title: 'Common distributions', topics: ['Binomial and Poisson distributions', 'Normal distribution', 'Sampling distributions and the central limit theorem'] }
    ]
  },
  {
    id: 'study-design', title: 'Study design & sampling', description: 'Connect the research question to the data you collect.',
    groups: [
      { title: 'Designing a study', topics: ['Cross-sectional studies', 'Cohort and case-control studies', 'Randomized controlled trials'] },
      { title: 'Population and non-randomized designs', topics: ['Ecological studies', 'Non-randomized intervention studies'] },
      { title: 'Planning and validity', topics: ['Sampling methods', 'Bias and confounding', 'Propensity matching', 'Sample size and statistical power', 'Interim analysis and monitoring in randomized trials'] }
    ]
  },
  {
    id: 'inference', title: 'Statistical inference', description: 'Estimate effects and reason about evidence.',
    groups: [
      { title: 'Estimation', topics: ['Point estimates and standard errors', 'Confidence intervals', 'Effect sizes'] },
      { title: 'Hypothesis testing', topics: ['Null and alternative hypotheses', 'P-values and significance levels', 'Type I and Type II errors', 'Multiple testing'] },
      { title: 'Inference frameworks', topics: ['Frequentist and Bayesian inference'] }
    ]
  },
  {
    id: 'comparisons', title: 'Comparing groups', description: 'Find methods for different outcomes and study designs.',
    groups: [
      { title: 'Numerical outcomes', topics: ['Independent and paired t-tests', 'Analysis of variance (ANOVA)', 'Mann–Whitney and Wilcoxon tests', 'Kruskal–Wallis test'] },
      { title: 'Categorical outcomes', topics: ['Chi-square test', 'Fisher’s exact test', 'McNemar’s test'] }
    ]
  },
  {
    id: 'regression', title: 'Correlation & regression', description: 'Explore associations and build statistical models.',
    groups: [
      { title: 'Associations and models', topics: ['Pearson and Spearman correlation', 'Simple and multiple linear regression', 'Logistic regression', 'Poisson and negative binomial regression'] },
      { title: 'Working with models', topics: ['Model assumptions and diagnostics', 'Interaction and effect modification', 'Model validation and overfitting'] }
    ]
  },
  {
    id: 'machine-learning', title: 'Machine learning & AI for health data', description: 'Learn prediction and pattern-discovery methods, from classic algorithms to deep learning.',
    groups: [
      { title: 'Supervised learning', topics: ['Introduction to machine learning for health data', 'Decision trees', 'Random forests', 'Gradient boosting', 'K-nearest neighbors'] },
      { title: 'Unsupervised learning', topics: ['Clustering in health data'] },
      { title: 'Neural networks and deep learning', topics: ['Neural networks for health data', 'Multilayer perceptrons', 'Convolutional neural networks', 'Recurrent neural networks', 'Transformers for health data'] }
    ]
  },
  {
    id: 'survival', title: 'Survival & longitudinal data', description: 'Work with time to events and repeated observations.',
    groups: [
      { title: 'Time-to-event analysis', topics: ['Censoring and survival functions', 'Kaplan–Meier curves and the log-rank test', 'Cox proportional hazards model', 'Markov models'] },
      { title: 'Repeated measurements', topics: ['Repeated measurement', 'Mixed-effects models', 'Generalized estimating equations'] },
      { title: 'Temporal and spatial data', topics: ['Time-series analysis in health research', 'Spatiotemporal analysis'] }
    ]
  },
  {
    id: 'clinical-research', title: 'Clinical research & evidence', description: 'Organize methods used to evaluate health evidence.',
    groups: [
      { title: 'Risk and diagnostic accuracy', topics: ['Risk ratios and odds ratios', 'Absolute risk differences', 'Sensitivity, specificity and predictive values', 'ROC curves and AUC', 'Decision-curve analysis'] },
      { title: 'Evidence synthesis', topics: ['Systematic reviews', 'Meta-analysis and forest plots', 'Heterogeneity and publication bias', 'Health economic evaluation'] }
    ]
  },
  {
    id: 'practice', title: 'Statistical practice', description: 'Make analyses transparent, reproducible and useful.',
    groups: [
      { title: 'Further methods', topics: ['Missing data and imputation', 'Bootstrap and permutation methods', 'Introduction to Bayesian inference'] },
      { title: 'From analysis to reporting', topics: ['Statistical analysis plans', 'Reproducible workflows', 'Reporting and interpreting results'] },
      { title: 'Monitoring and prediction', topics: ['Event monitoring and safety surveillance', 'Clinical event prediction'] }
    ]
  }
]

export const topicCount = sections.reduce((total, section) =>
  total + section.groups.reduce((count, group) => count + group.topics.length, 0), 0)

export interface TopicEntry {
  title: string
  tags: string[]
  href?: string
}

const availableTopicPages = new Set([
  'foundations/what-is-biostatistics',
  'foundations/categorical-and-numerical-data',
  'foundations/scales-of-measurement',
  'probability/binomial-and-poisson-distributions',
  'probability/sampling-distributions-and-the-central-limit-theorem',
  'probability/normal-distribution',
  'study-design/propensity-matching',
  'study-design/sample-size-and-statistical-power',
  'study-design/interim-analysis-and-monitoring-in-randomized-trials',
  'study-design/ecological-studies',
  'study-design/non-randomized-intervention-studies',
  'probability/conditional-probability-and-independence',
  'describing-data/frequency-tables',
  'study-design/bias-and-confounding',
  'clinical-research/health-economic-evaluation',
  'clinical-research/decision-curve-analysis',
  'machine-learning/multilayer-perceptrons',
  'machine-learning/neural-networks-for-health-data',
  'survival/markov-models',
  'survival/generalized-estimating-equations',
  'survival/repeated-measurement',
  'survival/cox-proportional-hazards-model',
  'practice/introduction-to-bayesian-inference',
  'practice/reproducible-workflows',
  'practice/event-monitoring-and-safety-surveillance',
  'describing-data/quantiles-and-the-interquartile-range',
  'describing-data/mean-median-and-mode',
  'regression/interaction-and-effect-modification',
  'regression/poisson-and-negative-binomial-regression',
  'machine-learning/transformers-for-health-data',
  'comparisons/independent-and-paired-t-tests',
  'machine-learning/random-forests',
  'practice/reporting-and-interpreting-results',
  'regression/model-validation-and-overfitting',
  'survival/spatiotemporal-analysis',
  'machine-learning/k-nearest-neighbors',
  'inference/frequentist-and-bayesian-inference',
  'inference/multiple-testing',
  'inference/p-values-and-significance-levels',
  'inference/point-estimates-and-standard-errors',
  'describing-data/scatter-plots-and-relationships',
  'foundations/data-quality-and-coding',
  'foundations/parameters-and-statistics',
])

// Flatten the old hierarchy into a topic directory. Former section and group
// labels remain useful as tags, but are no longer displayed as nested groups.
export const topicEntries: TopicEntry[] = sections.flatMap(section =>
  section.groups.flatMap(group => group.topics.map(title => ({
    title,
    tags: [section.title, group.title],
    href: availableTopicPages.has(articlePath(section.id, title)) ? articleHref(section.id, title) : undefined,
  })))
).sort((a, b) => Number(Boolean(b.href)) - Number(Boolean(a.href)) || a.title.localeCompare(b.title))

export const topicTags = [...new Set(topicEntries.flatMap(topic => topic.tags))]

export function filterTopics(query: string, activeTags: ReadonlySet<string> = new Set()): TopicEntry[] {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
  return topicEntries.filter(topic => {
    const matchesTag = activeTags.size === 0 || topic.tags.some(tag => activeTags.has(tag))
    const text = `${topic.title} ${topic.tags.join(' ')}`.toLocaleLowerCase()
    return matchesTag && terms.every(term => text.includes(term))
  })
}

// Turn a topic title into a URL-safe slug, e.g.
// 'What is biostatistics?' -> 'what-is-biostatistics'
// 'Fisher’s exact test' -> 'fishers-exact-test'
export function topicSlug(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['\u2019\u2018]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Article location relative to the app root, e.g. 'foundations/what-is-biostatistics'
export function articlePath(sectionId: string, title: string): string {
  return `${sectionId}/${topicSlug(title)}`
}

// href from the topic index page to a published article page
export function articleHref(sectionId: string, title: string): string {
  return `${articlePath(sectionId, title)}.html`
}

export interface TopicLocation { section: TopicSection; group: TopicGroup; title: string }

// Find the topic that owns a given slug (used by the article generator and tests).
export function findTopicBySlug(slug: string): TopicLocation | null {
  for (const section of sections) {
    for (const group of section.groups) {
      for (const title of group.topics) {
        if (topicSlug(title) === slug) return { section, group, title }
      }
    }
  }
  return null
}

export function filterSections(query: string): TopicSection[] {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return sections
  return sections.map(section => ({
    ...section,
    groups: section.groups.map(group => ({
      ...group,
      topics: group.topics.filter(topic => {
        const text = `${section.title} ${group.title} ${topic}`.toLocaleLowerCase()
        return terms.every(term => text.includes(term))
      })
    })).filter(group => group.topics.length > 0)
  })).filter(section => section.groups.length > 0)
}
