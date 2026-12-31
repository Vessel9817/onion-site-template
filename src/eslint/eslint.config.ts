import eslint from '@eslint/js';
import { importX } from 'eslint-plugin-import-x';
import sonarjs from 'eslint-plugin-sonarjs';
import { type ConfigObject, defineConfig } from 'eslint/config';
import globals from 'globals';
import { createRequire } from 'node:module';
import path from 'node:path';
import tseslint from 'typescript-eslint';

interface RecommendedConfigs {
    configs: {
        recommended: ConfigObject[];
    };
}

const require = createRequire(import.meta.url);
const stylistic = require('@stylistic/eslint-plugin') as RecommendedConfigs;

const JS_FILE_GLOBS = [
    '**/*.js',
    '**/*.cjs',
    '**/*.mjs',
    '**/*.ts',
    '**/*.cts',
    '**/*.mts',
];

const MONGO_JS_FILE_GLOBS = [
    '**/mongo/**/*.js',
    '**/mongo/**/*.cjs',
    '**/mongo/**/*.ts',
    '**/mongo/**/*.cts',
];

const IGNORE_FILE_CONFIG: ConfigObject = {
    ignores: [
        // Development
        '**/coverage/**',
        '**/logs/**',
        '**/*.log',
        '/src/nginx/**/*.conf',

        // Deployment
        '**/build/**',
        '**/dist/**',
        '**/*.min.*',
        '**/*.bundle.*',
        '**/*.map.js',
        '**/backup/**',

        // Temporary files
        '**/tmp/**',
        '**/temp/**',
        '**/cache/**',

        // Licenses
        '**/LICENSE',
        '**/LICENSE.md',
        '**/*.license',
        '**/licenses/**',

        // Dependencies
        '**/node_modules/**',
        '**/bower_components/**',

        // Secrets
        'hostname.txt',
        '**/.DS_Store',
        '**/.history',
        '**/.git/**',
        '**/*.env',
        '**/*.env.*',
        '**/secrets.json',
        '**/secrets.*.json',
        '**/secrets/**',
    ],
};

// https://typescript-eslint.io/users/configs/
const DEFAULT_JS_CONFIGS = defineConfig([
    sonarjs.configs!.recommended as ConfigObject,
    eslint.configs.recommended,
    stylistic.configs.recommended,
    tseslint.configs.strictTypeChecked,
    tseslint.configs.stylisticTypeChecked,
    importX.flatConfigs.recommended,
    importX.flatConfigs.typescript,
    {
        languageOptions: {
            parser: tseslint.parser,
            // https://typescript-eslint.io/getting-started/typed-linting/
            parserOptions: {
                tsconfigRootDir: path.resolve(
                    __dirname,
                    '..',
                    '..',
                    'tsconfig.json',
                ),
                projectService: {
                    allowDefaultProject: [__filename],
                },
                ecmaVersion: 'latest',
                sourceType: 'module',
            },
            globals: {
                ...globals.node,
            },
        },
    },
]);

const JS_CONFIG: ConfigObject = {
    files: JS_FILE_GLOBS,
    rules: {
        // https://eslint.org/docs/latest/rules/prefer-const
        'prefer-const': ['warn'],
        // https://eslint.org/docs/latest/rules/no-unexpected-multiline
        'no-unexpected-multiline': ['error'],

        // https://typescript-eslint.io/rules/no-non-null-assertion
        '@typescript-eslint/no-non-null-assertion': ['off'],
        // https://typescript-eslint.io/rules/no-require-imports
        '@typescript-eslint/no-require-imports': ['off'],
        // https://typescript-eslint.io/rules/prefer-includes
        '@typescript-eslint/prefer-includes': ['warn'],
        // https://typescript-eslint.io/rules/no-unused-vars
        '@typescript-eslint/no-unused-vars': ['warn'],
        // https://typescript-eslint.io/rules/no-empty-object-type
        '@typescript-eslint/no-empty-object-type': [
            'error',
            {
                allowInterfaces: 'with-single-extends',
                allowWithName: '^props$',
            },
        ],
        // https://typescript-eslint.io/rules/no-namespace
        '@typescript-eslint/no-namespace': ['off'],
        // https://typescript-eslint.io/rules/no-unnecessary-condition
        '@typescript-eslint/no-unnecessary-condition': [
            'error',
            {
                allowConstantLoopConditions: 'only-allowed-literals'
            }
        ],
        // https://typescript-eslint.io/rules/no-unsafe-class-instance-assignment
        '@typescript-eslint/no-unsafe-class-instance-assignment': ['off'],
        // https://typescript-eslint.io/rules/restrict-template-expressions
        '@typescript-eslint/restrict-template-expressions': ['error'],

        // https://eslint.style/rules/indent
        '@stylistic/indent': ['warn', 4],
        // https://eslint.style/rules/list-style
        '@stylistic/list-style': ['off'],
        // https://eslint.style/rules/semi
        '@stylistic/semi': [
            'warn',
            'always',
            {
                omitLastInOneLineBlock: true,
                omitLastInOneLineClassBody: true,
            },
        ],
        // https://eslint.style/rules/no-extra-semi
        '@stylistic/no-extra-semi': ['warn'],
        // https://eslint.style/rules/operator-linebreak
        '@stylistic/operator-linebreak': ['error', 'before'],
        // https://eslint.style/rules/comma-dangle
        '@stylistic/comma-dangle': ['off'],
        // https://eslint.style/rules/arrow-parens
        '@stylistic/arrow-parens': ['warn', 'always'],
        // https://eslint.style/rules/member-delimiter-style
        '@stylistic/member-delimiter-style': [
            'error',
            {
                singleline: {
                    delimiter: 'semi',
                    requireLast: false,
                },
                multiline: {
                    delimiter: 'semi',
                    requireLast: true,
                },
            },
        ],
        // https://eslint.style/rules/quotes
        '@stylistic/quotes': [
            'warn',
            'single',
            {
                avoidEscape: true,
                allowTemplateLiterals: 'always',
            },
        ],
        // https://eslint.style/rules/jsx-quotes
        '@stylistic/jsx-quotes': ['warn', 'prefer-single'],
        // https://eslint.style/rules/jsx/jsx-indent-props
        '@stylistic/jsx-indent-props': ['off'],
        // https://eslint.style/rules/jsx/jsx-one-expression-per-line
        '@stylistic/jsx-one-expression-per-line': ['off'],

        // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-named-as-default-member.md
        'import-x/no-named-as-default-member': ['off'],
        // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-named-as-default.md
        'import-x/no-named-as-default': ['off'],

        // https://sonarsource.github.io/rspec/#/rspec/S1135/javascript
        'sonarjs/todo-tag': ['off']
    },
};

const MONGO_JS_CONFIG: ConfigObject = {
    files: MONGO_JS_FILE_GLOBS,
    languageOptions: {
        globals: {
            ...globals.mongo,
            __dirname: 'readonly',
            __filename: 'readonly',
            db: 'writable',
            disableTelemetry: 'readonly',
        },
    },
};

const CONFIG: ConfigObject[] = [
    IGNORE_FILE_CONFIG,
    ...DEFAULT_JS_CONFIGS,
    JS_CONFIG,
    MONGO_JS_CONFIG,
];

export default CONFIG;
