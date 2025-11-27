import { Link } from "react-router-dom";

const Dashboard = () => {
  const role = localStorage.getItem("role");

  const commonCards = [
    { title: "Books Available", path: "/books" },
    { title: "Issue Book", path: "/issue-book" },
    { title: "Return Book", path: "/return-book" },
    { title: "Fine Payment", path: "/finepay" },
    { title: "Membership", path: "/membership" },
  ];

  const adminCards = [
    { title: "Add Book", path: "/add-book" },
    { title: "Update Book", path: "/update-book" },
    { title: "User Management", path: "/users" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">

        {/* Common cards visible to ALL (admin + user) */}
        {commonCards.map((item, index) => (
          <Link key={index} to={item.path}>
            <div className="card bg-base-200 shadow-lg hover:shadow-2xl cursor-pointer p-6 rounded-xl transition hover:-translate-y-1">
              <h2 className="text-xl font-semibold">{item.title}</h2>
            </div>
          </Link>
        ))}

        {/* Admin-only Feature Cards */}
        {role === "admin" &&
          adminCards.map((item, index) => (
            <Link key={index} to={item.path}>
              <div className="card bg-primary text-white shadow-lg hover:shadow-2xl cursor-pointer p-6 rounded-xl transition hover:-translate-y-1">
                <h2 className="text-xl font-semibold">{item.title}</h2>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Dashboard;
