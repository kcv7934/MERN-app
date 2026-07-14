# MERN App

A full-stack web application built with the MERN stack. The project includes a React client, a Node.js and Express server, and a MongoDB database.

The client and server can be run normally with npm or inside separate Docker containers.

## Technologies Used

- MongoDB
- Express.js
- React
- Node.js
- Docker
- JavaScript
- HTML
- CSS

## Project Structure

```text
MERN/
├── client/
│   ├── Dockerfile
│   ├── package.json
|   └── public/
│   └── src/
├── server/
│   ├── Dockerfile
│   ├── package.json
│   └── app.js
├── .gitignore
└── README.md
```

## Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=8000
MONGO_URL=mongodb://localhost:27017/mern
```

The `.env` file is not included in the repository.

## Run Without Docker

MongoDB must be running locally before starting the server.

### Start the Server

```bash
cd server
npm install
npm start
```

The server runs at:

```text
http://localhost:8000
```

### Start the Client

Open another terminal:

```bash
cd client
npm install
npm start
```

The client runs at:

```text
http://localhost:3000
```

## Run With Docker

MongoDB must still be running locally on the host computer.

### Build and Run the Server

```bash
cd server
docker build -t server-mern .
docker run --name mern-server -p 8000:8000 server-mern
```

### Build and Run the Client

Open another terminal:

```bash
cd client
docker build -t client-mern .
docker run --name mern-client -p 3000:3000 client-mern
```
