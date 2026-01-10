export default class Book {
    constructor(title, author, year) {
        this._title = title;
        this._author = author;
        this._year = year;
    }

    get title() {
        return this._title;
    }

    set title(value) {
        if (typeof value !== 'string' || value.length === 0) {
            console.error("Error. Not null");
            return;
        }
        this._title = value;
    }

    get author() {
        return this._author;
    }

    set author(value) {
        if (typeof value !== 'string' || value.length === 0) {
            console.error("Error. Not null");
            return;
        }
        this._author = value;
    }

    get year() {
        return this._year;
    }

    set year(value) {
        const currentYear = new Date().getFullYear();
        if (typeof value !== 'number' || value > currentYear) {
            console.error("Error. Invalid year");
            return;
        }
        this._year = value;
    }

    printInfo() {
        console.log(`Книга: "${this.title}", Автор: ${this.author}, Рік: ${this.year}`);
    }

    static getOldestBook(books) {
        if (!Array.isArray(books) || books.length === 0) return null;
        return books.reduce((oldest, current) => (current.year < oldest.year ? current : oldest));
    }
}