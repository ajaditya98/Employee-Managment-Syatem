import { z } from "zod";

export const employeeSchema = z.object({
    employeeId: z.string().min(1, "Employee ID is required"),
    name: z.string().min(1, "Employee Name is required"),
    email: z.string().email("Invalid email format"),
    mobile: z.string().regex(/^\d{10}$/, "Mobile number must be exactly 10 digits"),
    department: z.string().min(1, "Department is required"),
    designation: z.string().optional(),
    joiningDate: z.string().optional(),
    status: z.enum(["Active", "Inactive"]),
});
