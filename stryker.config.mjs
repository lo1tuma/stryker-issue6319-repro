/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
export default {
    testRunner: 'mocha',
    checkers: ['typescript'],
    tsconfigFile: 'tsconfig.json',
    mutate: ['src/**/*.ts'],
    reporters: ['clear-text', 'progress']
};
