import mongoose from "mongoose";
import app from "./index.js";
main().catch((err) => console.log(err));
async function main() {
    await mongoose.connect(process.env.MONGODB_URL);
    app.listen(process.env.PORT, () => {
        console.log(`Example app listening on port ${process.env.PORT}`);
    });
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
//# sourceMappingURL=sarver.js.map