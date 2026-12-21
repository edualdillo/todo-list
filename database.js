import knex from "knex";

const db = knex({
    client: "sqlite3",
    connection:{
        filename: "./tareas.db"
    },
    useNullAsDefault: true
});
export default db;