
import React, { useEffect, useState } from "react";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "../services/StudentApi";

function Student() {

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    });

    const [editId, setEditId] = useState(null);

    // GET - Fetch all students
    const fetchStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            console.log("Error fetching students:", error);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // POST - Add student
    // PUT - Update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = {
                ...formData,
                age: Number(formData.age)
            };

            if (editId) {
                await updateStudent(editId, studentData);
                alert("Student updated successfully");
            } else {
                await addStudent(studentData);
                alert("Student added successfully");
            }

            setFormData({
                name: "",
                email: "",
                department: "",
                age: ""
            });

            setEditId(null);

            fetchStudents();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // Edit student
    const handleEdit = (student) => {
        setFormData({
            name: student.name,
            email: student.email,
            department: student.department,
            age: student.age
        });
      setEditId(student._id);
    };

    // DELETE - Delete student
    const handleDelete = async (id) =>{
        try {
          await deleteStudent(id);
          alert("Student deleted successfully");
          fetchStudents();
         } catch (error) {
            console.log(error);
            alert("Error deleting student");
        }
    };

    // Cancel update
    const handleCancel = () => {
        setEditId(null);

        setFormData({
            name: "",
            email: "",
            department: "",
            age: ""
        });
    };

    return (
        <div style={{ padding: "30px" }}>

            <h1>Student Management System</h1>

            <h2>
                {editId ? "Update Student" : "Add Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="department"
                    placeholder="Enter Department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="50"
                    required
                />

                <br /><br />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>
//this button shows only when ur editing a student
                {editId && (
                    <button
                        type="button"
                        onClick={handleCancel}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />
          <h2>Student List</h2>
            <table border="1" cellPadding="10">
                  <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                        <tr key={student._id}>
                          <td>{student.name}</td>
                          <td>{student.email}</td>
                          <td>{student.department}</td>
                          <td>{student.age}</td>
                          <td>
                            <button
                        onClick={() => handleEdit(student)}>
                                    Edit
                                </button>

                                <button
                        onClick={() => handleDelete(student._id)}>
                                  Delete
                                </button>
                            </td>
                      </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Student;
