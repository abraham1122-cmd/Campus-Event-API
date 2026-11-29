

import * as argon2 from "argon2"

async function main(){

    console.log("Admin", await argon2.hash("admin1234"));
    console.log("Organizer", await argon2.hash("organizer1234"))
    console.log("User", await argon2.hash("user1234"));

}

main();