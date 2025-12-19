import {mongoose} from 'mongoose'

const {Schema} = mongoose;

//this is our user schema
//user decided upon the roles of teacher and student
const UserSchema = new Schema({
  _id: ObjectId,
  name: String,
  email: String,
  password: String, // hashed with bcrypt
  role: "teacher" | "student"
})

//attendance schema to track student attendance in classes
const AttendanceSchema = new Schema({
  _id: ObjectId,
  classId: ObjectId,
  studentId: ObjectId,
  status: "present" | "absent"
})

//class schema to represent classes taught by teachers
//here teacherid references a user with role teacher
//and studentIds is an array of user references with role student
const ClassSchema = new Schema({
  _id: ObjectId,
  className: String,
  teacherId: ObjectId, // reference to User
  studentIds: [ObjectId] // array of User references
})

const User = mongoose.model('UserModel',UserSchema);
const Class = mongoose.model('ClassModel',ClassSchema);
const Attendance= mongoose.model('AttendanceModel',AttendanceSchema);

export { User };
export { Class };
export { Attendance };