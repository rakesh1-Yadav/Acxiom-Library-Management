import { Routes, Route } from "react-router-dom";

import PrivateRoute from "./components/PrivateRoute";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import IssueBook from "./pages/IssueBook";
import ReturnBook from "./pages/ReturnBook";
import FinePay from "./pages/FinePay";
import Membership from "./pages/Membership";
import UserManagement from "./pages/UserManagement";
import UpdateBook from "./pages/UpdateBook";

const App = () => {
  return (
    <Routes>

      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Dashboard (Admin + User) */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute roles={["admin", "user"]}>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Books (Admin + User) */}
      <Route
        path="/books"
        element={
          <PrivateRoute roles={["admin", "user"]}>
            <Books />
          </PrivateRoute>
        }
      />

      {/* Add Book (Admin only) */}
      <Route
        path="/add-book"
        element={
          <PrivateRoute roles={["admin"]}>
            <AddBook />
          </PrivateRoute>
        }
      />

      {/* Update Book (Admin only) */}
      <Route
        path="/update-book"
        element={
          <PrivateRoute roles={["admin"]}>
            <UpdateBook />
          </PrivateRoute>
        }
      />

      {/* Issue Book (Admin + User) */}
      <Route
        path="/issue-book"
        element={
          <PrivateRoute roles={["admin", "user"]}>
            <IssueBook />
          </PrivateRoute>
        }
      />

      {/* Return Book (Admin + User) */}
      <Route
        path="/return-book"
        element={
          <PrivateRoute roles={["admin", "user"]}>
            <ReturnBook />
          </PrivateRoute>
        }
      />

      {/* Fine Pay (Admin + User) */}
      <Route
        path="/finepay"
        element={
          <PrivateRoute roles={["admin", "user"]}>
            <FinePay />
          </PrivateRoute>
        }
      />

      {/* Membership (Admin + User) */}
      <Route
        path="/membership"
        element={
          <PrivateRoute roles={["admin", "user"]}>
            <Membership />
          </PrivateRoute>
        }
      />

      {/* User Management (Admin only) */}
      <Route
        path="/users"
        element={
          <PrivateRoute roles={["admin"]}>
            <UserManagement />
          </PrivateRoute>
        }
      />

      {/* Default Redirect */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
};

export default App;
