import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

function App() {

  // =========================
  // LOGIN STATES
  // =========================

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [adminEmail, setAdminEmail] =
    useState("");

  const [adminPassword, setAdminPassword] =
    useState("");


  // =========================
  // UI STATES
  // =========================

  const [darkMode, setDarkMode] =
    useState(false);

  const [currentTime, setCurrentTime] =
    useState(new Date());


  // =========================
  // EMPLOYEE STATES
  // =========================

  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [salaryFilter, setSalaryFilter] =
    useState("");

  const [sortOption, setSortOption] =
    useState("");

  const [name, setName] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [role, setRole] =
    useState("");

  const [salary, setSalary] =
    useState("");

  const [rating, setRating] =
    useState("");

  const [editId, setEditId] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);


  // =========================
  // LOGIN
  // =========================

  const handleLogin = () => {

    if (
      adminEmail === "admin@gmail.com" &&
      adminPassword === "admin123"
    ) {

      setIsLoggedIn(true);

    } else {

      alert("Invalid Credentials");

    }

  };


  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {

    setIsLoggedIn(false);

  };


  // =========================
  // ADD EMPLOYEE
  // =========================

  const addEmployee = () => {

    if (
      !name ||
      !department ||
      !role ||
      !salary ||
      !rating
    ) {

      alert("Fill all fields");

      return;

    }

    const newEmployee = {

      _id: Date.now(),

      name,
      department,
      role,
      salary,
      rating,

    };

    setEmployees((prev) => [
      ...prev,
      newEmployee,
    ]);

    setName("");
    setDepartment("");
    setRole("");
    setSalary("");
    setRating("");

  };


  // =========================
  // DELETE EMPLOYEE
  // =========================

  const deleteEmployee = (id) => {

    const confirmDelete =
      window.confirm(
        "Delete Employee?"
      );

    if (!confirmDelete) return;

    setEmployees(

      employees.filter(
        (emp) => emp._id !== id
      )

    );

  };


  // =========================
  // EDIT EMPLOYEE
  // =========================
   
  const editEmployee = (employee) => {

  setName(employee.name);

  setDepartment(
    employee.department
  );

  setRole(employee.role);

  setSalary(employee.salary);

  setRating(employee.rating);

  setEditId(employee._id);

  setIsEditing(true);

  document
    .getElementById(
      "employeeForm"
    )
    .scrollIntoView({
      behavior: "smooth",
    });

};
  


  // =========================
  // UPDATE EMPLOYEE
  // =========================

  const updateEmployee = () => {

    const updatedEmployees =
      employees.map((emp) => {

        if (emp._id === editId) {

          return {

            ...emp,

            name,
            department,
            role,
            salary,
            rating,

          };

        }

        return emp;

      });

    setEmployees(updatedEmployees);

    setName("");
    setDepartment("");
    setRole("");
    setSalary("");
    setRating("");

    setIsEditing(false);

  };


  // =========================
  // ADD DEMO
  // =========================

  const addDemoEmployee = () => {

  const demoSets = [

    // ======================
    // DEMO SET 1
    // ======================

    [

      {
        _id: Date.now() + 1,
        name: "Vishnu",
        department: "AI & DS",
        role: "Frontend Developer",
        salary: 50000,
        rating: 5,
      },

      {
        _id: Date.now() + 2,
        name: "Arun",
        department: "Cyber Security",
        role: "Backend Developer",
        salary: 65000,
        rating: 4,
      },

      {
        _id: Date.now() + 3,
        name: "Priya",
        department: "Data Science",
        role: "ML Engineer",
        salary: 72000,
        rating: 5,
      },

    ],


    // ======================
    // DEMO SET 2
    // ======================

    [

      {
        _id: Date.now() + 4,
        name: "Rahul",
        department: "Cloud Computing",
        role: "DevOps Engineer",
        salary: 80000,
        rating: 4,
      },

      {
        _id: Date.now() + 5,
        name: "Sneha",
        department: "UI/UX",
        role: "Designer",
        salary: 55000,
        rating: 5,
      },

      {
        _id: Date.now() + 6,
        name: "Kavin",
        department: "Software",
        role: "Full Stack Developer",
        salary: 70000,
        rating: 4,
      },

    ],


    // ======================
    // DEMO SET 3
    // ======================

    [

      {
        _id: Date.now() + 7,
        name: "John",
        department: "Testing",
        role: "QA Engineer",
        salary: 48000,
        rating: 3,
      },

      {
        _id: Date.now() + 8,
        name: "Meena",
        department: "HR",
        role: "HR Manager",
        salary: 60000,
        rating: 5,
      },

      {
        _id: Date.now() + 9,
        name: "Ajay",
        department: "Networking",
        role: "Network Engineer",
        salary: 67000,
        rating: 4,
      },

    ],


    // ======================
    // DEMO SET 4
    // ======================

    [

      {
        _id: Date.now() + 10,
        name: "Suresh",
        department: "Finance",
        role: "Accountant",
        salary: 52000,
        rating: 4,
      },

      {
        _id: Date.now() + 11,
        name: "Divya",
        department: "Marketing",
        role: "SEO Specialist",
        salary: 58000,
        rating: 5,
      },

      {
        _id: Date.now() + 12,
        name: "Rohit",
        department: "Sales",
        role: "Sales Executive",
        salary: 62000,
        rating: 4,
      },

    ],


    // ======================
    // DEMO SET 5
    // ======================

    [

      {
        _id: Date.now() + 13,
        name: "Naveen",
        department: "Operations",
        role: "Operations Manager",
        salary: 77000,
        rating: 5,
      },

      {
        _id: Date.now() + 14,
        name: "Keerthi",
        department: "Support",
        role: "Support Engineer",
        salary: 49000,
        rating: 4,
      },

      {
        _id: Date.now() + 15,
        name: "Harish",
        department: "Software",
        role: "React Developer",
        salary: 69000,
        rating: 5,
      },

    ],


    // ======================
    // DEMO SET 6
    // ======================

    [

      {
        _id: Date.now() + 16,
        name: "Anu",
        department: "AI & DS",
        role: "Data Analyst",
        salary: 61000,
        rating: 4,
      },

      {
        _id: Date.now() + 17,
        name: "Bharath",
        department: "Cyber Security",
        role: "Security Analyst",
        salary: 73000,
        rating: 5,
      },

      {
        _id: Date.now() + 18,
        name: "Pooja",
        department: "UI/UX",
        role: "UI Designer",
        salary: 56000,
        rating: 4,
      },

    ],


    // ======================
    // DEMO SET 7
    // ======================

    [

      {
        _id: Date.now() + 19,
        name: "Deepak",
        department: "Networking",
        role: "System Admin",
        salary: 64000,
        rating: 4,
      },

      {
        _id: Date.now() + 20,
        name: "Shalini",
        department: "HR",
        role: "Recruiter",
        salary: 53000,
        rating: 5,
      },

      {
        _id: Date.now() + 21,
        name: "Karthik",
        department: "Testing",
        role: "Automation Tester",
        salary: 60000,
        rating: 4,
      },

    ],


    // ======================
    // DEMO SET 8
    // ======================

    [

      {
        _id: Date.now() + 22,
        name: "Monika",
        department: "Marketing",
        role: "Content Strategist",
        salary: 59000,
        rating: 5,
      },

      {
        _id: Date.now() + 23,
        name: "Yogesh",
        department: "Sales",
        role: "Business Analyst",
        salary: 71000,
        rating: 4,
      },

      {
        _id: Date.now() + 24,
        name: "Nithya",
        department: "Finance",
        role: "Financial Analyst",
        salary: 68000,
        rating: 5,
      },

    ],


    // ======================
    // DEMO SET 9
    // ======================

    [

      {
        _id: Date.now() + 25,
        name: "Sanjay",
        department: "Operations",
        role: "Project Coordinator",
        salary: 65000,
        rating: 4,
      },

      {
        _id: Date.now() + 26,
        name: "Lavanya",
        department: "Software",
        role: "NodeJS Developer",
        salary: 74000,
        rating: 5,
      },

      {
        _id: Date.now() + 27,
        name: "Vicky",
        department: "Cloud Computing",
        role: "Cloud Architect",
        salary: 90000,
        rating: 5,
      },

    ],


    // ======================
    // DEMO SET 10
    // ======================

    [

      {
        _id: Date.now() + 28,
        name: "Abinaya",
        department: "Support",
        role: "Customer Support",
        salary: 47000,
        rating: 4,
      },

      {
        _id: Date.now() + 29,
        name: "Dinesh",
        department: "AI & DS",
        role: "AI Engineer",
        salary: 85000,
        rating: 5,
      },

      {
        _id: Date.now() + 30,
        name: "Riya",
        department: "UI/UX",
        role: "Graphic Designer",
        salary: 54000,
        rating: 4,
      },

    ],

  ];


  // RANDOM UNIQUE SET

  const usedNames =
  employees.map(
    (emp) => emp.name
  );

const availableSets =
  demoSets.filter((set) =>

    !set.some((emp) =>

      usedNames.includes(
        emp.name
      )

    )

  );


if (
  availableSets.length === 0
) {

  alert(
    "All Demo Employees Added"
  );

  return;

}


const randomSet =

  availableSets[
    Math.floor(
      Math.random() *
      availableSets.length
    )
  ];


setEmployees((prev) => [

  ...prev,

  ...randomSet,

]);

};


  // =========================
  // CLEAR ALL
  // =========================

  const clearAllEmployees = () => {

    const confirmDelete =
      window.confirm(
        "Delete ALL Employees?"
      );

    if (!confirmDelete) return;

    setEmployees([]);

  };


  // =========================
  // FILTER + SORT
  // =========================

  const filteredEmployees =
    employees

      .filter((employee) =>

        (
          employee.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||

          employee.department
            .toLowerCase()
            .includes(search.toLowerCase()) ||

          employee.role
            .toLowerCase()
            .includes(search.toLowerCase())
        )

        &&

        (
          salaryFilter === "" ||

          Number(employee.salary)
          >= Number(salaryFilter)
        )

      )

      .sort((a, b) => {

        if (
          sortOption ===
          "salaryHigh"
        ) {

          return b.salary - a.salary;

        }

        if (
          sortOption ===
          "salaryLow"
        ) {

          return a.salary - b.salary;

        }

        if (
          sortOption ===
          "ratingHigh"
        ) {

          return b.rating - a.rating;

        }

        return 0;

      });


  // =========================
  // CHART DATA
  // =========================

  const departmentData =
    Object.values(

      employees.reduce(
        (acc, employee) => {

          if (
            !acc[
              employee.department
            ]
          ) {

            acc[
              employee.department
            ] = {

              name:
                employee.department,

              value: 0,

            };

          }

          acc[
            employee.department
          ].value += 1;

          return acc;

        },

        {}

      )

    );


  // =========================
  // COLORS
  // =========================

  const COLORS = [

  "#00a274",
  "#eb7711c6",
  "#416bea",
  "#fc80ef",
  "#ec437b",
  "#000000",
  "#9575CD",
  "#9f0d7d",
  "#6aebff",

  "#ccbd46",
  "#3dc000",
  "#905742",
  "#90A4AE",
  "#f73131",
  "#bce1ff",
  "#c8ffcb",
  "#BA68C8",
  "#218400",
  "#FFB74D",

  "#2680a6",
  "#5C6BC0",
  "#EC407A",
  "#29B6F6",
  "#9CCC65",
  "#AB47BC",
  "#FFA726",
  "#8D6E63",
  "#42A5F5",
  "#66BB6A",

  "#D4E157",
  "#7E57C2",
  "#FF7043",
  "#26C6DA",
  "#BDBDBD",
  "#EF5350",
  "#8BC34A",
  "#03A9F4",
  "#FFCA28",
  "#9E9D24",

  "#5E35B1",
  "#00ACC1",
  "#43A047",
  "#1ef425",
  "#3949AB",
  "#00897B",
  "#C0CA33",
  "#6D4C41",
  "#1E88E5",
  "#D81B60",

];


  // =========================
  // PDF
  // =========================

  const downloadPDF = () => {

  window.print();

};


  // =========================
  // CSV
  // =========================

  const exportCSV = () => {

  const headers = [
    "Name",
    "Department",
    "Role",
    "Salary",
    "Rating",
  ];

  const rows = employees.map(
    (emp) => [

      emp.name,

      emp.department,

      emp.role,

      emp.salary,

      emp.rating,

    ]
  );

  let csvContent =
    "data:text/csv;charset=utf-8,";

  csvContent +=
    headers.join(",") + "\n";

  rows.forEach((row) => {

    csvContent +=
      row.join(",") + "\n";

  });

  const encodedUri =
    encodeURI(csvContent);

  const link =
    document.createElement("a");

  link.setAttribute(
    "href",
    encodedUri
  );

  link.setAttribute(
    "download",
    "employees.csv"
  );

  document.body.appendChild(link);

  link.click();

};


  // =========================
  // USE EFFECT
  // =========================

  useEffect(() => {

    const timer =
      setInterval(() => {

        setCurrentTime(
          new Date()
        );

      }, 1000);

    return () =>
      clearInterval(timer);

  }, []);


  // =========================
  // LOGIN PAGE
  // =========================

  if (!isLoggedIn) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gray-900">

        <div className="bg-white p-8 rounded-xl shadow-lg w-96">

          <h1 className="text-3xl font-bold text-center mb-6 text-black">
            Admin Login
          </h1>

          <input
            type="email"
            placeholder="Admin Email"
            className="border p-3 rounded w-full mb-4 text-black"
            value={adminEmail}
            onChange={(e) =>
              setAdminEmail(
                e.target.value
              )
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded w-full mb-6 text-black"
            value={adminPassword}
            onChange={(e) =>
              setAdminPassword(
                e.target.value
              )
            }
          />

          <button
            onClick={handleLogin}
            className="bg-blue-700 text-white w-full py-3 rounded"
          >
            Login
          </button>

        </div>

      </div>

    );

  }


  // =========================
  // MAIN UI
  // =========================

  return (

    <div
      className={
        darkMode
          ? "min-h-screen bg-gray-900 text-white"
          : "min-h-screen bg-gray-100 text-black"
      }
    >

      {/* HEADER */}

      <div className="bg-blue-700 text-white p-5 shadow-lg">

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">
              Smart Employee Management System
            </h1>

            <p className="text-blue-100 mt-2">

              {
                currentTime.toLocaleDateString()
              }

              {" | "}

              {
                currentTime.toLocaleTimeString()
              }

            </p>

          </div>

          <div className="flex gap-4">

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className="bg-white text-black px-4 py-2 rounded-lg"
            >

              {
                darkMode
                  ? "☀ Light"
                  : "🌙 Dark"
              }

            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </div>

        </div>

      </div>


      <div className="p-5">

        {/* FORM */}

        <div
  id="employeeForm"
  className={`${darkMode ? "bg-gray-800 text-white" : "bg-white"} p-6 rounded-xl shadow mb-10`}
>

          <h2 className="text-3xl font-bold mb-6">

            {
              isEditing
                ? "Update Employee"
                : "Add Employee"
            }

          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Employee Name"
              className="border p-3 rounded text-black"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Department"
              className="border p-3 rounded text-black"
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Role"
              className="border p-3 rounded text-black"
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Salary"
              className="border p-3 rounded text-black"
              value={salary}
              onChange={(e) =>
                setSalary(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Rating"
              className="border p-3 rounded text-black"
              value={rating}
              onChange={(e) =>
                setRating(e.target.value)
              }
            />

          </div>

          <button
            onClick={
              isEditing
                ? updateEmployee
                : addEmployee
            }
            className="bg-blue-700 text-white px-6 py-3 rounded-lg mt-6"
          >

            {
              isEditing
                ? "Update Employee"
                : "Add Employee"
            }

          </button>

        </div>


        {/* ACTION BUTTONS */}

        <div className="flex flex-wrap gap-4 mb-10">

          <button
            onClick={addDemoEmployee}
            className="bg-orange-500 text-white px-5 py-3 rounded-lg"
          >
            Add Demo
          </button>

          <button
            onClick={() =>
              window.location.reload()
            }
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            Refresh
          </button>

          <button
            onClick={clearAllEmployees}
            className="bg-red-700 text-white px-5 py-3 rounded-lg"
          >
            Clear All
          </button>

          <button
            onClick={downloadPDF}
            className="bg-purple-600 text-white px-5 py-3 rounded-lg"
          >
            PDF
          </button>

          <button
            onClick={exportCSV}
            className="bg-green-600 text-white px-5 py-3 rounded-lg"
          >
            CSV
          </button>

        </div>



        {/* PIE CHART */}

        <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-6 rounded-xl shadow mb-8`}>

          <h2 className="text-2xl font-bold mb-16">
            Department Analytics
          </h2>

          <div className="h-80">

            <ResponsiveContainer width="100%" height="80%">

              <PieChart>

  <Pie
    data={departmentData}
    dataKey="value"
    nameKey="name"
    outerRadius={128}
    label={({ percent }) =>
      `${(percent * 100).toFixed(1)}%`
    }
  >

    {departmentData.map(
      (entry, index) => (

        <Cell
          key={`cell-${index}`}
          fill={
            COLORS[
              index %
              COLORS.length
            ]
          }
        />

      )
    )}

  </Pie>

  <Tooltip />

  <Legend
  layout="vertical"
  verticalAlign="middle"
  align="right"
  formatter={(value) => {

    const item =
      departmentData.find(
        (d) => d.name === value
      );

    return `${value} (${item?.value || 0})`;

  }}
/>

</PieChart>

                <Tooltip />


            </ResponsiveContainer>

          </div>

        </div>


        {/* BAR CHART */}

        <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-6 rounded-xl shadow mb-10`}>

          <h2 className="text-2xl font-bold mb-6">
            Salary Analytics
          </h2>

          <div className="h-[450px] overflow-x-auto">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={employees}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
  dataKey="name"
  angle={-35}
  textAnchor="end"
  interval={0}
  height={80}
  tick={{ fontSize: 12 }}
/>

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="salary"
                  fill="#8884d8"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* SEARCH + FILTER */}

        <div className="flex flex-wrap gap-4 mb-10">

          <input
            type="text"
            placeholder="Search Employee"
            className="border p-3 rounded text-black"
            value={search}
            onChange={(e) => {

  setSearch(
    e.target.value
  );

}}

onKeyDown={(e) => {

  if (e.key === "Enter") {

    document
      .getElementById(
        "employeeTable"
      )
      .scrollIntoView({
        behavior: "smooth",
      });

  }

}}
          />

          <input
            type="number"
            placeholder="Filter Salary"
            className="border p-3 rounded text-black"
            value={salaryFilter}
            onChange={(e) =>
              setSalaryFilter(
                e.target.value
              )
            }
          />

          <select
            className="border p-3 rounded text-black"
            value={sortOption}
            onChange={(e) =>
              setSortOption(
                e.target.value
              )
            }
          >

            <option value="">
              Sort By
            </option>

            <option value="salaryHigh">
              Salary High → Low
            </option>

            <option value="salaryLow">
              Salary Low → High
            </option>

            <option value="ratingHigh">
              Rating High → Low
            </option>

          </select>

        </div>


        {/* EMPLOYEE TABLE */}

        <div
  id="employeeTable"
  className={`${darkMode ? "bg-gray-800" : "bg-white"} p-6 rounded-xl shadow`}
>

          <h2 className="text-3xl font-bold mb-6">
            Employee Table
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead>

                <tr className="bg-gray-200 text-black">

                  <th className="p-3 text-left">
                    Profile
                  </th>

                  <th className="p-3 text-left">
                    Name
                  </th>

                  <th className="p-3 text-left">
                    Department
                  </th>

                  <th className="p-3 text-left">
                    Role
                  </th>

                  <th className="p-3 text-left">
                    Salary
                  </th>

                  <th className="p-3 text-left">
                    Rating
                  </th>

                  <th className="p-3 text-left">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredEmployees.map(
                  (emp) => (

                    <tr
                      key={emp._id}
                      className="border-b hover:bg-gray-100 text-black"
                    >

                      <td className="p-3">

                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

                          {
                            emp.name
                              .charAt(0)
                              .toUpperCase()
                          }

                        </div>

                      </td>

                      <td className="p-3">
                        {emp.name}
                      </td>

                      <td className="p-3">
                        {emp.department}
                      </td>

                      <td className="p-3">
                        {emp.role}
                      </td>

                      <td className="p-3">
                        ₹ {emp.salary}
                      </td>

                      <td className="p-3">
                        ⭐ {emp.rating}
                      </td>

                      <td className="p-3 flex gap-3">

                        <button
                          onClick={() =>
                            editEmployee(emp)
                          }
                          className="bg-yellow-500 text-white px-4 py-2 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteEmployee(emp._id)
                          }
                          className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>
    
          </div>
          
        </div>


          {/* ANALYTICS */}

        <div className="flex flex-wrap gap-4 mb-10"></div>

        <h2 className="text-3xl font-bold mb-6">
           Employee Analytics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-5 rounded-xl shadow`}>

            <h2 className="text-lg font-semibold">
              💰 Highest Salary
            </h2>

            <p className="text-3xl font-bold text-green-600 mt-4">

              ₹ {

                employees.length > 0

                  ?

                  Math.max(
                    ...employees.map(
                      (emp) =>
                        Number(emp.salary)
                    )
                  )

                  :

                  0

              }

            </p>

          </div>


          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-5 rounded-xl shadow`}>

            <h2 className="text-lg font-semibold">
              ⭐ Average Rating
            </h2>

            <p className="text-3xl font-bold text-yellow-500 mt-4">

              {

                employees.length > 0

                  ?

                  (
                    employees.reduce(
                      (total, emp) =>
                        total +
                        Number(emp.rating),
                      0
                    ) / employees.length
                  ).toFixed(1)

                  :

                  0

              }

            </p>

          </div>


          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-5 rounded-xl shadow`}>

            <h2 className="text-lg font-semibold">
              👨‍💼 Employees
            </h2>

            <p className="text-3xl font-bold text-blue-600 mt-4">
              {employees.length}
            </p>

          </div>


          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-5 rounded-xl shadow`}>

            <h2 className="text-lg font-semibold">
              🏢 Departments
            </h2>

            <p className="text-3xl font-bold text-purple-600 mt-4">

              {

                [...new Set(
                  employees.map(
                    (e) => e.department
                  )
                )].length

              }

            </p>

          </div>

        </div>


        </div>

      </div>


  );

}

export default App;