import db from "./database.js";

async function crearTablas(){
    const existe = await db.schema.hasTable("tareas");
    if(!exista){
        await db.schema.createTable("tareas",tabla=>{
            tabla.increments("id").primary();
            tabla.string("titulo").notNullable();
            tabla.boolean("completada").notNullable().defaultTo(false);
        });
    }
    console.log("Base de datos preparada");
}
crearTablas()
.catch(console.error)
.finally(() => db.destroy());