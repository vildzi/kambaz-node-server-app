export default function PathParameters(app) {
  const calculate = (req, res, operation) => {
    const { a, b } = req.params;
    const x = parseInt(a, 10);
    const y = parseInt(b, 10);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      res.status(400).json({ message: "Parameters a and b must be numbers" });
      return;
    }
    const result = operation(x, y);
    res.send(result.toString());
  };

  app.get("/lab5/add/:a/:b", (req, res) => calculate(req, res, (a, b) => a + b));
  app.get("/lab5/subtract/:a/:b", (req, res) =>
    calculate(req, res, (a, b) => a - b)
  );
  app.get("/lab5/multiply/:a/:b", (req, res) =>
    calculate(req, res, (a, b) => a * b)
  );
  app.get("/lab5/divide/:a/:b", (req, res) =>
    calculate(req, res, (a, b) => a / b)
  );
}
