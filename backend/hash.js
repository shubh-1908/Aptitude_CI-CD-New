import bcrypt from "bcrypt";

const password = "admin123";

const hash = await bcrypt.hash(password, 10);
console.log("HASH:", hash);

const verify = await bcrypt.compare(password, hash);
console.log("VERIFY:", verify);
