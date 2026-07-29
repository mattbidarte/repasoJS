function Player(name, marker) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.name = name;
  this.marker = marker;

  this.sayName = function () {
    console.log(this.name);
  };
}

const player1 = new Player("Matias", "X");
const player2 = new Player("Tamahra", "O");

player1.sayName();
player2.sayName();

//------------------------------------------
//EJERCICIO
function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;

  this.info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read}.`;
  };
}

const Book1 = new Book("The Hobbit", "J.R.R. Tolkien", 295, "not read yet");
console.log(Book1.info());
