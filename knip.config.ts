import type { KnipConfig } from 'knip'

import tsconfig from './tsconfig.json'

const config: KnipConfig = {
  ignoreDependencies: [],
  paths: tsconfig.compilerOptions.paths,
  project: ['**/*.{js,ts}!'],
}

export default config
