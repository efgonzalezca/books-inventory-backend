# Inventory Management System - Backend
This repository contains the backend for the Inventory Management System, a RESTful API designed to manage book inventory. It provides endpoints to handle book data efficiently, ensuring smooth operations for adding, updating, retrieving, and organizing inventory information.

## 📄 Table of Contents

- [🚀Quickstart](#🚀quickstart)
    - [🔍Prerequisites](#🔍prerequisites)
    - [📦Dependencies](#📦dependencies)
    - [💻Development](#💻development)
- [🌐Deployment](#🌐deployment)
- [🔧Built With](#🔧built-with)
- [👥Authors](#👥authors)
- [📜License](#📜license)

# 🚀Quickstart

## 🔍Prerequisites

Before you begin configuring and running this project, make sure you have the following components installed on your system:

1. **Git**: To clone the repository and collaborate in development.

2. **Node.js y npm**: This project is developed in Node.js, so you will need Node.js to run the code and npm to manage the dependencies.

3. **PostgreSQL**: The project also uses PostgreSQL with Prisma as an ORM. Install PostgreSQL and make sure it is running.

4. **Prisma**: The ORM used to manage database schemas and queries.

5. **Docker (optional)**: Docker allows you to run applications in containers, including the ability to run PostgreSQL in a container.

## 📦Dependencies

This project uses the following technologies and versions:

- **Node.js**: = 22.20.0
- **PostgreSQL** = 15.14

Please keep these versions in mind when setting up your development environment.

## 💻Development

Describe how to install all development dependencies and run the application.

```bash
# Install dependencies
$ npm install

# [OPTIONAL] Run docker compose to create postgresql database
$ docker compose up -d

# Apply development migrations
$ npm run migrate:dev

# Generate client to interact with the database
$ npm run generate

# Run the app in development mode
$ npm run dev
```

<span style="color:red">Remember to create the environment variables before starting the project following the example in the repository.</span>

# 🌐Deployment


# 🔧Built With

* [Node.js](https://nodejs.org/es)
* [Express.js](https://expressjs.com/es/)
* [Prisma](https://www.prisma.io/)

# 👥Authors

* **Efraín González** - *Backend development* - [efgonzalezca](https://github.com/efgonzalezca)

# 📜License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.