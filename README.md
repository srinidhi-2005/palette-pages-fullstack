# 🎨 Palette & Pages

### *Books inspired by art, flavor, photography, and imagination.*

Palette & Pages is a full-stack creative book management web application where users can explore, organize, and manage books related to creativity, photography, sketching, cooking, and artistic inspiration.

---

## ✨ Features

### 📚 Book Management
- Add new books
- Update existing books
- Delete books
- View all books

### 🔍 Search & Filtering
- Search books by:
  - Title
  - Author
  - Price

### 🖼️ Image Support
- Optional image URL support
- Dynamic book cover previews

### 🎨 Modern UI
- Responsive card-based layout
- Creative aesthetic theme
- Interactive hover animations
- Search dropdown filters

---

## 🛠️ Tech Stack

### Frontend
- React.js (Create React App)
- Axios
- CSS3

### Backend
- Spring Boot
- Spring Data JPA
- REST APIs
- Hibernate

### Database
- MySQL

---

## 📂 Project Structure

```bash
Palette-and-Pages/
│
├── frontend/      # React frontend
│
├── demo/          # Spring Boot backend
│
└── README.md
```

---

## ⚙️ Backend Features

- CRUD REST APIs
- Data Validation
- Global Exception Handling
- ResponseEntity usage
- Search APIs
- MySQL Integration
- Environment Variable Configuration

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /books | Get all books |
| GET | /books/{id} | Get book by ID |
| POST | /books | Add new book |
| PUT | /books | Update book |
| DELETE | /books/{id} | Delete book |
| GET | /books/title/{title} | Search by title |
| GET | /books/author/{author} | Search by author |
| GET | /books/price/{price} | Search by price |

---

## 🔐 Environment Variables

Backend uses environment variables for secure database credentials.

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/${DB_NAME}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

---

## 🚀 Run Backend

```bash
cd demo
mvn spring-boot:run
```

---

## 💻 Run Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🌱 Future Improvements

- User Authentication
- Favorites / Wishlist
- Cloud Image Upload
- Pagination
- Dark Mode
- Deployment

---

## 📸 Preview

### Home Page

![Home Page](/frontend/public/screenshots/webapp.png)

### Search & Filtering

![Search Filter](/frontend/public/screenshots/filter.png)

---

## 👩‍🎨 Inspiration

Palette & Pages was designed as a creative digital space inspired by art, sketching, photography, cooking, and visual storytelling.