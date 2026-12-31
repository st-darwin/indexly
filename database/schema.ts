import { integer, text , pgTable  , timestamp ,  date , varchar, pgEnum} from "drizzle-orm/pg-core";

// just stating the types just like we have integer() and text()
export const STATUS_ENUM = pgEnum( "status" , ["PENDING" , "APPROVED" , "REJECTED"]);
export const ROLE_ENUM = pgEnum("role" , ["USER" , "ADMIN"]);
export const  BORROW_STATUS_ENUM = pgEnum("borrow_status" , ["BORROWED" , "RETURNED"]);

export const users= pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  fullName : varchar("full_name" , {length : 255}).notNull(),
  email : text("email").notNull().unique(),
  universityId : integer("university_id").notNull().unique(),
  password : text("password").notNull(),
  universityCard : text("university_card").notNull(),
  status : STATUS_ENUM("status").default("PENDING").notNull(),
  role : ROLE_ENUM("role").default("USER").notNull(),
  lastActivityDate : date("last_activity_date").defaultNow(),
  createdAt : timestamp("created_at" , {
   withTimezone: true 
  }).defaultNow(),







});
