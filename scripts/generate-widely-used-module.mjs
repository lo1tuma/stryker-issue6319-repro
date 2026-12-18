import { mkdir, writeFile } from 'node:fs/promises';

const functionCount = 500;

const functions = Array.from({ length: functionCount }, (_, index) => {
    return `export function step${index}(value: number): number {\n    return value > ${index} ? value + ${index} : value - ${index};\n}\n`;
});
const calls = Array.from({ length: functionCount }, (_, index) => `step${index}`).join(', ');

await mkdir(new URL('../src/', import.meta.url), { recursive: true });
await writeFile(
    new URL('../src/widely-used.ts', import.meta.url),
    `${functions.join('\n')}\nexport function useEverything(value: number): number {\n    return [${calls}].reduce((result, step) => step(result), value);\n}\n`
);
