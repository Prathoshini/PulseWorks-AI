import StudentCard from "../components/StudentCard"
import { Button } from "@/components/ui/button"
import StudentDetails from "@/components/StudentDetails"
import StudentForm from "@/components/StudentForm"
import { useEffect,useState } from "react"
import socket from "../services/socket"


function Dashboard() {
//   const[students,setStudents]=useState([]);

//   useEffect(()=>{
// document.title="Student count"+students.length
// },[students])
// const addStudent=(student)=>{
//   setStudents([...students,student])
// }

//   return (
// <>
// <h1>DashBoard</h1>
// <p>Students count:{students.length}</p>
// <StudentForm onAdd={addStudent}/>
// <>
// {students.map((s,index)=>(
//   <StudentDetails key={index} {...s}/>

// ))}
// </>
// </>
//   )}

 useEffect(() => {

    // Connect to backend
    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    // Check connection error
    socket.on("connect_error", (error) => {
      console.log("Connection error:", error.message);
    });

    // Cleanup when component closes
    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, []);

  return (
    <div>
      <h1>Student Dashboard</h1>
      <p>Welcome to Student Management System!</p>
      <p>Check the browser console for Socket.IO connection status.</p>
    </div>
  );
}

export default Dashboard