import Book from './Book.js';

export default class EBook extends Book {
    constructor(title, author, year, fileFormat) {
        super(title, author, year);
        this._fileFormat = fileFormat;
    }

    get fileFormat() {
        return this._fileFormat;
    }

    set fileFormat(value) {
        const formats = ['PDF', 'EPUB', 'MOBI', 'FB2'];
        if (!formats.includes(value.toUpperCase())) {
            console.error(`Error: Invalid format ${value} . Use: ${formats.join(', ')}`);
            return;
        }
        this._fileFormat = value;
    }

    printInfo() {
        console.log(`Ebook: "${this.title}", Author: ${this.author}, Year: ${this.year}, Format: ${this.fileFormat}`);
    }

    static fromBook(bookInstance, format) {
        return new EBook(bookInstance.title, bookInstance.author, bookInstance.year, format);
    }
}