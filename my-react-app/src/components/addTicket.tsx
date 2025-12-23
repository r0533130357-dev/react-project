import { useForm } from "react-hook-form";
import type { PrioritiesANDStatuses, Ticket } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { useTickets } from "../context/ticketContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetPrioritiesApi } from "../services/Service";


const AddTicket = () => {
    const [priority, setPriority] = useState<PrioritiesANDStatuses[]>([])
    

    useEffect(() => {
        const fetchPriorities = async () => {
            try {
                setPriority(await GetPrioritiesApi())
            }
            catch (error) {
                console.error("Error fetching priorities", error)
            } 
        }
          fetchPriorities()
    }, [])

    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<Ticket>();

    // const Navigate = useNavigate();

    const context = useAuth();
    const user = context?.user;
    const { addNewTicket } = useTickets();

    const onSubmit = async (data: Ticket) => {
        try {

            data.assigned_to = user?.id || 0;
            addNewTicket(data);
            navigate('/dashboard/tickets');
        }
        catch (error) {
            console.error("Adding ticket failed", error);
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="title">title:</label>
                <input
                    id="title"
                    type="text"
                    placeholder="title"
                    {...register("subject", { required: "title is required" })}

                />
                {errors.subject && <p>{errors.subject.message}</p>}
            </div>

            <div>
                <label htmlFor="description">Description:</label>
                <input
                    id="description"
                    type="text"
                    placeholder="Description"
                    {...register("description", { required: "Description is required" })}
                />
                {errors.description && <p>{errors.description.message}</p>}
            </div>
            <div>
                <label htmlFor="priority">Priority:</label>

                <select
                    id="priority"
                    defaultValue=""
                    {...register("priority_id", {
                        required: "Priority is required"
                    })}
                >
                    <option value="" disabled>
                        Select priority
                    </option>

                    {priority.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>

                {errors.priority_id && (
                    <p>{errors.priority_id.message}</p>
                )}
            </div>
            <button type="submit">Add Ticket</button>
        </form>
    );
};

export default AddTicket;
