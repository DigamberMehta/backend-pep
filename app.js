import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 4000;

app.use(express.json());

const filepath = path.join(import.meta.dirname, "data.json");

const readData = () => JSON.parse(fs.readFileSync(filepath, "utf8"));

const writeData = (data) =>
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));

app.get("/students", (req, res) => {
  const students = readData();
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const students = readData();
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ error: "not found" });
  res.json(student);
});

app.post("/students", (req, res) => {
  const students = readData();
  const newStu = {
    id: Date.now(),
    ...req.body,
  };
  students.push(newStu);
  writeData(students);
  res.status(201).json(newStu);
});

app.put("/students/:id", (req, res) => {
  const students = readData();
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ error: "Not found" });
  Object.assign(student, req.body);
  writeData(students);
  res.json(student);
});

app.delete("/students/:id", (req, res) => {
  let students = readData();
  students = students.filter((s) => s.id !== parseInt(req.params.id));
  writeData(students);
  res.json(students);
});

app.listen(PORT, () => {
  console.log(`running on http://localhost:${PORT}`);
});
