// Dummy Employee Data
const emp = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    address: "Pune, Maharashtra",
    contactNumber: "9876543210",
    dateOfBirth: "12-05-1998",
    joiningDate: "10-01-2023",
    department: "HR"
  },
  {
    id: 2,
    name: "Priya Patil",
    email: "priya@gmail.com",
    address: "Mumbai, Maharashtra",
    contactNumber: "9876501234",
    dateOfBirth: "22-08-1997",
    joiningDate: "15-03-2022",
    department: "IT"
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit@gmail.com",
    address: "Nashik, Maharashtra",
    contactNumber: "9988776655",
    dateOfBirth: "18-11-1995",
    joiningDate: "20-07-2021",
    department: "Finance"
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    address: "Nagpur, Maharashtra",
    contactNumber: "9123456780",
    dateOfBirth: "05-02-1999",
    joiningDate: "01-09-2023",
    department: "Marketing"
  },
  {
    id: 5,
    name: "Karan Singh",
    email: "karan@gmail.com",
    address: "Aurangabad, Maharashtra",
    contactNumber: "9012345678",
    dateOfBirth: "30-06-1996",
    joiningDate: "12-12-2020",
    department: "Sales"
  }
];


//  GET ALL EMPLOYEES
const getAllEmp = (req, res) => {
  try {
    res.status(200).send({employees: emp});
  } catch (error) {
    res.status(500).send({message: "Server Error"});
  }
};


//  CREATE EMPLOYEE
const createEmp = (req, res) => {
  try {
    const {
      name,
      email,
      address,
      contactNumber,
      dateOfBirth,
      joiningDate,
      department
    } = req.body;

    const newEmp = {
      id: Date.now(),
      name,
      email,
      address,
      contactNumber,
      dateOfBirth,
      joiningDate,
      department
    };

    emp.push(newEmp);

    res.status(201).send({message: "Employee added successfully",employee: newEmp});

  } catch (error) {
    res.status(500).send({message: "Server error" });
  }
};


//  DELETE EMPLOYEE
const deleteEmp = (req, res) => {
  try {
    const { ID } = req.params

    const index = emp.findIndex((e) => e.id == ID);

    if (index === -1) {
      return res.status(404).send({message: "Employee not found" });
    }

    emp.splice(index, 1);

    res.status(200).send({message: "Employee deleted successfully"});

  } catch (error) {
    res.status(500).send({ message: "Server error" });
  }
};


//  UPDATE EMPLOYEE
const updateEmp = (req, res) => {
  try {
    const { ID } = req.params;
    const { address } = req.body;

    const index = emp.findIndex((e) => e.id == ID);

    if (index === -1) {
      return res.status(404).send({ success: false, message: "Employee not found" });
    }

    if (address) {
      emp[index].address = address;
    }

    res.status(200).send({message: "Employee updated successfully",employee: emp[index]});

  } catch (error) {
    res.status(500).send({ success: false, message: "Server error" });
  }
};


//  DEPARTMENT WISE EMPLOYEES
const departmentWise = (req, res) => {
  try {
    const result = emp.reduce((acc, curr) => {
      if (!acc[curr.department]) {
        acc[curr.department] = [];
      }
      acc[curr.department].push(curr);
      return acc;
    }, {});

    res.status(200).send({data: result});

  } catch (error) {
    res.status(500).send({ message: "Server error" });
  }
};


//  JOINING MONTH WISE EMPLOYEES
const joiningMonth = (req, res) => {
  try {
    const result = emp.reduce((acc, curr) => {
      const month = curr.joiningDate.split("-")[1];

      if (!acc[month]) {
        acc[month] = [];
      }
      acc[month].push(curr);

      return acc;
    }, {});

    res.status(200).send({data: result});

  } catch (error) {
    res.status(500).send({ message: "Server error" });
  }
};


//  CURRENT MONTH BIRTHDAY EMPLOYEES
const currentMonth = (req, res) => {
  try {
    const currentMonth = new Date().getMonth() + 1;

    const result = emp.filter((e) => {
      const birthMonth = parseInt(e.dateOfBirth.split("-")[1]);
      return birthMonth === currentMonth;
    });

    res.status(200).send({currentMonth,employees: result});

  } catch (error) {
    res.status(500).send({ message: "Server error" });
  }
};



const searchEmp = (req, res) => {
    try {
        const name = req.query.name;

        if (!name) {
            return res.status(400).json({
                msg: "Name query parameter is required"
            });
        }

        const result = employees.filter(emp =>
            emp.name.toLowerCase().includes(name.toLowerCase())
        );

        if (result.length === 0) {
            return res.status(404).json({
                msg: "No employees found"
            });
        }

        res.status(200).json({
            msg: "Employees found",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};



const city = (req, res) => {
    try {
        const city = req.query.city;

        if (!city) {
            return res.status(400).json({
                msg: "City query parameter is required"
            });
        }

        const result = employees.filter(emp =>
            emp.city.toLowerCase().includes(city.toLowerCase())
        );

        if (result.length === 0) {
            return res.status(404).json({
                msg: "No employees found in this city"
            });
        }

        res.status(200).json({
            msg: "Employees found",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};



const joiningDate = (req, res) => {
    try {
        const order = req.query.order || "asc"; 
        // asc = oldest first, desc = newest first

        const sorted = [...employees].sort((a, b) => {
            const dateA = new Date(a.joiningDate);
            const dateB = new Date(b.joiningDate);

            return order === "desc"
                ? dateB - dateA
                : dateA - dateB;
        });

        res.status(200).json({
            msg: `Employees sorted by joining date (${order})`,
            data: sorted
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};



const name = (req, res) => {
    try {
        const sorted = [...employees].sort((a, b) => {
            return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
        });

        res.status(200).json({
            msg: "Employees sorted by name (A-Z)",
            data: sorted
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};



const count = (req, res) => {
    try {
        const count = employees.length;

        res.status(200).json({
            msg: "Total employee count fetched successfully",
            totalEmployees: count
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};

// EXPORT ALL
module.exports = {
  getAllEmp,
  createEmp,
  deleteEmp,
  updateEmp,
  departmentWise,
  joiningMonth,
  currentMonth,
  searchEmp,
  city,
  joiningDate,
  name,
  count
};