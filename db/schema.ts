import {sqliteTable,text} from "drizzle-orm/sqlite-core";
export const records=sqliteTable("records",{k:text("k").primaryKey(),v:text("v").notNull()});
