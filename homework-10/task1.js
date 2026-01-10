import Book from './Book.js';
import EBook from './EBook.js';

const book1 = new Book("Кобзар", "Тарас Шевченко", 1840);
const book2 = new Book("1984", "Джордж Орвелл", 1949);
const book3 = new Book("Маруся Чурай", "Ліна Костенко", 1979);

console.log("Data about books:");
book1.printInfo();
book2.printInfo();
book3.printInfo();

const ebook1 = new EBook("Відьмак", "Анджей Сапковський", 1986, "EPUB");
console.log("\nData about ebook:");
ebook1.printInfo();

console.log("\n Setters with validation:");
book1.year = 1839;
book1.title = ""; 
book1.printInfo();


const allBooks = [book1, book2, book3, ebook1];
const oldest = Book.getOldestBook(allBooks);
console.log("\n The oldest book is:");
oldest.printInfo();


const newEbookFromBook = EBook.fromBook(book2, "PDF");
console.log("\n Created EBook from Book:");
newEbookFromBook.printInfo();