# HR Application

This project is a simple HR application that allows you to manage employee data. It uses a mock database with `json-server` to simulate a backend API.

## Project Structure

```
hr-app
├── public
│   └── index.html
├── src
│   ├── components
│   │   ├── App.jsx
│   │   └── AddEmployee.jsx
│   └── index.js
├── db.json
├── package.json
└── README.md
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd hr-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Create the mock database:**
   The `db.json` file is already included in the project. It contains an array of employees under the key "employees".

4. **Run the json-server:**
   Add the following script to your `package.json` under "scripts":
   ```json
   "scripts": {
     "server": "json-server --watch db.json --port 3001"
   }
   ```
   Then run:
   ```
   npm run server
   ```

5. **Start the React application:**
   You can start your React application using:
   ```
   npm start
   ```

## Usage

- The application will fetch and display a list of employees from the mock API.
- You can add new employees using the form provided in the application. Upon submission, the new employee data will be sent to the server and the list will be updated accordingly.

## Technologies Used

- React
- Axios
- json-server

## License

This project is licensed under the MIT License.# hr-app
