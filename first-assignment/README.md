# Module 1: Web Development Practice

A collection of introductory exercises built with semantic HTML, CSS, and vanilla JavaScript.

## Project pages

- [Home and CSS shapes](html/index.html)
- [JavaScript conditionals](html/operators.html)
- [Console calculator](html/calculator.html)
- [Random dog image viewer](html/ajax.html)
- [Pokémon explorer](html/pokemon.html)

## Standalone project

- [Digimon API app](digimon/index.html) — a self-contained project with its own HTML, CSS, and JavaScript.

## Folder structure

```text
first-assignment/
├── digimon/    Standalone Digimon API project
├── html/       Page markup
├── js/         Page scripts
├── styles/     Shared stylesheets
└── README.md   Module guide
```

The `index.html` file in this directory is a small compatibility entry point for the existing GitHub Pages URL. The project pages themselves are kept in `html/`.

## Run locally

Open `html/index.html` in a browser. The conditionals page displays browser prompts, and its results are also written to the developer console. The calculator is available as `calculate(number, operator, number)` in the console. The AJAX and Pokémon pages need an internet connection to request data from their APIs. Open `digimon/index.html` separately for the Digimon project; it also requires an internet connection.
