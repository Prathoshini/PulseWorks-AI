
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentSchema } from "../lib/studentSchema";

function StudentForm({ onAdd, onUpdate, editingStudent }) {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      name: "",
      email: "",
      age: "",
      department: ""
    }
  });

  // Fill form when Edit button is clicked
  useEffect(() => {
    if (editingStudent) {
      reset({
        name: editingStudent.name,
        email: editingStudent.email,
        age: editingStudent.age,
        department: editingStudent.department
      });
    } else {
      reset({
        name: "",
        email: "",
        age: "",
        department: ""
      });
    }
  }, [editingStudent, reset]);

  // Submit form
  const submit = async (data) => {
    let success;

    if (editingStudent) {
      success = await onUpdate(data);
    } else {
      success = await onAdd(data);
    }

    if (success) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)}>

      <h2>
        {editingStudent ? "Update Student" : "Add Student"}
      </h2>

      <input
        {...register("name")}
        placeholder="Enter Name"
      />
      <p>{errors.name?.message}</p>

      <input
        {...register("email")}
        placeholder="Enter Email"
      />
      <p>{errors.email?.message}</p>

      <input
        type="number"
        {...register("age")}
        placeholder="Enter Age"
      />
      <p>{errors.age?.message}</p>

      <select {...register("department")}>
        <option value="">Select Department</option>
        <option value="CSE">CSE</option>
        <option value="IT">IT</option>
        <option value="ECE">ECE</option>
        <option value="MECH">MECH</option>
      </select>
      <p>{errors.department?.message}</p>

      <button type="submit">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>

    </form>
  );
}

export default StudentForm;
