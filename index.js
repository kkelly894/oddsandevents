// state

// components - reusable

// render - paints

// anytime you mutate state, you want to render/redraw

const bank = [];
const odds = [];
const evens = [];

//helper functions
// adds to the bank
function addToBank(number) {
  bank.push(number);
  render();
}

//sort number from bank and add to odd or even

function sort() {
  const number = bank.shift();
  if (number % 2 === 0) {
    evens.push(number);
  } else {
    odds.push(number);
  }
}

function sortOne() {
  sort();
  render();
}

function sortAll() {
  while (bank.length > 0) {
    sort();
  }
  render();
}

// components fr

function NumberForm() {
  //  <form>
  //     <label>
  //       Add numbers to bank
  //       <input type="text" name="number" type="number" />
  //     </label>
  //     <button>Add number</button>
  //     <button>Sort 1</button>
  //     <button>Sort all</button>
  //   </form>;

  const $form = document.createElement("form");

  $form.innerHTML = `
  <label>
    Add numbers to bank
    <input type="number" name="number" />
  </label>

  <button type="submit">Add number</button>

  <button type="button" id="sort-one-btn">Sort 1</button>
  <button type="button" id="sort-all-btn">Sort all</button>
`;
  $form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData($form);
    const number = data.get("number");
    // if the text box is empty, exit - no longer submit form
    if (number === "") {
      return;
    }
    addToBank(Number(number));
  });

  $form.querySelector("#sort-one-btn").addEventListener("click", function () {
    sortOne();
  });

  $form.querySelector("#sort-all-btn").addEventListener("click", function () {
    sortAll();
  });
  return $form;
}

function NumberInBank(number) {
  const $span = document.createElement("span");
  $span.textContent = number + " ";
  return $span;
}

function NumberBank(label, numbers) {
  const $section = document.createElement("section");
  $section.innerHTML = `
    <h2>${label}</h2>
    <output></output>
    `;
  const $numbers = numbers.map((number, index) => {
    const $span = NumberInBank(number);

    if (index < numbers.length - 1) {
      $span.textContent = number + ", ";
    }

    return $span;
  });

  $section.querySelector("output").replaceChildren(...$numbers);
  return $section;
}

//whenever you change state, you want to redraw the page

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Odds and Events</h1>
    <NumberForm></NumberForm>
    <NumberBank id="bank"></NumberBank>
    <NumberBank id="odds"></NumberBank>
    <NumberBank id="evens"></NumberBank>
    `;
  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("NumberBank#bank").replaceWith(NumberBank("Bank", bank));
  $app.querySelector("NumberBank#odds").replaceWith(NumberBank("Odds", odds));
  $app
    .querySelector("NumberBank#evens")
    .replaceWith(NumberBank("Evens", evens));
}

render();
