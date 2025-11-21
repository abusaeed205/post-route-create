export default interface userType {
    id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: "user" | "student" | "instructor" | "admin" | "superAdmin";
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=user.interface.d.ts.map