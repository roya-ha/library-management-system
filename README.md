# Library Management System

**A modular, console-based library management application built with JavaScript and Node.js.
The project is designed to use Node.js built-in modules without external npm packages or frameworks.**


## About the Project

The **Library Management System** is a collaborative JavaScript project developed by Alpha Team. The system brings together six interconnected modules to manage library members, book collections, borrowing activities, reservations, fines, and operational reports.
The system keeps different responsibilities organized while allowing modules to work together as a complete application.


## Key Features

- **Member Management:** Register, search, update, and manage library members.
- **Book Catalog:** Add, update, search, and manage books and their availability.
- **Loan Management:** Borrow, return, renew, and track overdue books.
- **Reservations:** Manage reservation requests and waiting queues.
- **Fine Management:** Calculate, track, and process overdue fines.
- **Reports & Analytics:** Generate insights into library activity and records.


## Built With

- **JavaScript (ES6+)** — Application logic
- **Node.js** — Runtime environment
- **ES Modules** — Modular code organization
- **JSON** — Data storage
- **Git & GitHub** — Version control and collaboration


## System Architecture

The application follows a **modular, service-oriented structure**. Each module has two main responsibilities:

- **Service layer:** Handles business logic, validation, and data operations.
- **Menu layer:** Manages user interaction, displays available actions, and communicates with services.

### Core Workflow Integration

The modules are designed to work together through defined service dependencies.

```mermaid
flowchart TD
    A[Main Application] --> B[Authentication]
    A --> C[Members]
    A --> D[Books]
    A --> E[Loans]
    A --> F[Reservations]
    A --> G[Fines]
    A --> H[Reports]

    E --> C
    E --> D
    E --> F
    E --> G

    F --> C
    F --> D

    H --> C
    H --> D
    H --> E
    H --> F
    H --> G
```


## Project Structure

```text
library-management/
|
├── src/
|   |
│   ├── app.js
│   ├── auth.js
│   │
│   ├── utils/
│   │   ├── input.js
│   │   ├── fileManager.js
│   │   ├── idGenerator.js
│   │   ├── validator.js
│   │   └── dateHelper.js
│   │
│   ├── modules/
│   │   ├── members/
│   │   ├── books/
│   │   ├── loans/
│   │   ├── reservations/
│   │   ├── fines/
│   │   └── reports/
|   |
│   └── data/
|
├── .gitignore
├── package.json
└── README.md
```


## How to Run

1. Make sure you have **Node.js** installed on your computer.

2. Clone the repository:
```bash
git clone https://github.com/roya-ha/library-management-system

```
3. Navigate to the project directory:
```bash
cd library-management-system
```
4. Run the application:
```bash
node src/app.js
```

- The application starts with librarian authentication before opening the main menu.


## Team Contributions

| Developer | Module | Branch |
|---|---|---|
| **Roya Hassan Zada** · Team Lead | Main Application, Member Management & <br> Reservation Management | `feature/member-management` <br> `feature/reservation-management` |
| **Beheshta Azizi** | Book Catalog & Authentication | `feature/book-management` |
| **Freshta Hussaini** | Loan Management & File Management | `feature/loan-management` |
| **Raihana Nazim** | Fine Management & Validation | `feature/fine-management` |
| **Zahra Ahmadyar** | Reports & Analytics & Date Utilities | `feature/reports-analytics` |


##  Project Goal

Our goal is to build a functional, well-structured, and maintainable Library Management System while improving our JavaScript programming, problem-solving, and teamwork skills.