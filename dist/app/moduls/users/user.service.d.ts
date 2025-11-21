import type userType from "./user.interface.js";
export declare const UserServices: {
    createUserService: (payload: userType) => Promise<import("mongoose").Document<unknown, {}, userType, {}, import("mongoose").DefaultSchemaOptions> & userType & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getUserService: () => Promise<(import("mongoose").Document<unknown, {}, userType, {}, import("mongoose").DefaultSchemaOptions> & userType & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
};
//# sourceMappingURL=user.service.d.ts.map