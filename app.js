import express from "express";
import employees from "#db/employees";
import { getEmployee } from "#db/employees";

const app = express();
export default app;

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employee/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(id);

  if (employee === undefined) {
    return res
      .status(404)
      .send(`That employee does not exist in the directory.`);
  }
  res.send();
});
