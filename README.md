# React To Angular Proof-of-Concept

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.4.

This project is based on the project referenced in the page https://medium.com/@zacky_14189/embedding-react-components-in-angular-the-easy-way-60f796b68aef. 

## Background

This project is a proof-of-concept implementation of a React component in an Angular project. More specifically, this project implements the `Price` component from the `texada-ui` package that exists in `texada-web-ui`. 

## Project Modifications to Allow for React Code
A base Angular project will require changes to allow for the file extension React uses `.tsx` to be considered valid. 

### Packages

*     "@react-spring/web": "10.0.3",
    "react": "19.2.0",
    "react-dom": "19.2.0",

        "@types/react-dom": "19.2.3",

### tsconfig.json

The compiler options will need to include the following:
* `"jsx": "react-jsx",`
* `"moduleResolution": "bundler",`
* `"declaration": false,`
* `"lib": ["ES2022","dom"],`
* `"esModuleInterop": true,`
* `"allowSyntheticDefaultImports": true,`
* `"skipLibCheck": true`

### tsconfig.app.json

The include statement will need to be updated

```json
"include": [
    "src/**/*.d.ts",
    "src/**/*.ts",
    "src/**/*.tsx"
]
```

## Implementing a React Component

To import a React component into this project:
1. Find the files for the component in the `src/components` folder in the origin project and copy the folder
1. Paste the folder into the `src/components` folder of this project
1. Create a wrapper `.ts` file for the component
    * Use `src\components\price\PriceWrapper.ts` as an example
1. Some minor modifications to the component's `.tsx` fle may be necessary
    * For example, the `Price.tsx` file no longer imports the `.scss` file, that's handled by the `PriceWrapper.ts` now

After this, the component can be used as normal using the selector defined in the `@Component` section.

Component declaration in `PriceWrapper.ts`
```typescript
@Component({
  selector: 'react-price-component',
  template: `<div #${containerElementName}></div>`,
  styleUrl: './Price.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

Component being used in `app.html`
```html
<react-price-component
    [type]="'grandtotal'"
    [color]="'green'"
    [label]="'Total Amount'"
    [value]="299.99"
></react-price-component>
```

### Creating the Wrapper 

Using `src\components\price\PriceWrapper.ts` as a base, the only changed necessary are the:
* The @Component selector and style
* Input fields to define the component
* Implementing any functions which need to pass their call to the React component

NOTE: We should create a base Wrapper class so we don't need to define the `init` and `destroy` every time

## Development server

To start a local development server, run:

```bash
npm run start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
