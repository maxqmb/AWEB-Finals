import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'booksapp';
  readonly APIUrl = "http://localhost:5038/api/books/";

  constructor(private http: HttpClient) {}

  books: any = [];

  refreshBooks() {
    this.http.get(this.APIUrl + 'GetBooks').subscribe(data => {
      this.books = data;
    });
  }

  ngOnInit() {
    this.refreshBooks();
  }

  addBook() {
    const newBook = (<HTMLInputElement>document.getElementById("newBook")).value;
    const newDesc = (<HTMLInputElement>document.getElementById("newDesc")).value;
    const newPrice = (<HTMLInputElement>document.getElementById("newPrice")).value;
    const newAuthor = (<HTMLInputElement>document.getElementById("newAuthor")).value;
    const newGenre = (<HTMLInputElement>document.getElementById("newGenre")).value;

    const formData = new FormData();
    formData.append("title", newBook);
    formData.append("description", newDesc);
    formData.append("price", newPrice.toString());
    formData.append("author", newAuthor);
    formData.append("genre", newGenre);

    this.http.post(this.APIUrl + 'AddBook', formData).subscribe(data => {
      alert(data);
      this.refreshBooks();

      // Clear inputs after adding
      (<HTMLInputElement>document.getElementById("newBook")).value = "";
      (<HTMLInputElement>document.getElementById("newDesc")).value = "";
      (<HTMLInputElement>document.getElementById("newPrice")).value = "";
      (<HTMLInputElement>document.getElementById("newAuthor")).value = "";
      (<HTMLInputElement>document.getElementById("newGenre")).value = "";
    });
  }

  deleteBook(id: any) {
    this.http.delete(this.APIUrl + 'DeleteBook?id=' + id).subscribe(data => {
      alert(data);
      this.refreshBooks();
    });
  }
}
