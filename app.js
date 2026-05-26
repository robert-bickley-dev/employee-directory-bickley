import express from "express";
import employees from "#db/employees";
import { getEmployee } from "#db/employees";

const app = express();
export default app;

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees", (req, res) => {
  res.send(employees);
});

app.get("/employees/random", (req, res) => {
  const employee = employees[Math.floor(Math.random() * employees.length)];
  res.send(employee);
});

app.get("/employees/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(+id);

  if (employee === undefined) {
    return res
      .status(404)
      .send(`That employee does not exist in the directory.`);
  }
  res.send(employee);
});
