import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { NewUser } from "../models/auth";
import { useUsers } from "../context/UsersContext";

const AddUser = () => {
  const navigate = useNavigate();
  const { addUser } = useUsers();

  const { register, handleSubmit, formState: { errors } } = useForm<NewUser>();

  const onSubmit = async (data: NewUser) => {
    try {
      await addUser(data);
      navigate('/dashboard/users'); // חזרה לרשימת משתמשים
    } catch (error) {
      console.error("Adding user failed", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" placeholder="Name" {...register("name", { required: "Name is required" })} />
        {errors.name && <p>{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" type="text" placeholder="Email" {...register("email", { required: "Email is required" })} />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Password" {...register("password", { required: "Password is required" })} />
        {errors.password && <p>{errors.password.message}</p>}
      </div>

      <div>
        <label htmlFor="role">Role</label>
        <input id="role" type="text" placeholder="Role" {...register("role", { required: "Role is required" })} />
        {errors.role && <p>{errors.role.message}</p>}
      </div>

      <button type="submit">Add User</button>
    </form>
  );
};

export default AddUser;
