export default function QueryParameters(app) {
  const calculator = (req, res) => {
    const { a, b, operation } = req.query;
    const x = parseInt(a, 10);
    const y = parseInt(b, 10);

    if (Number.isNaN(x) || Number.isNaN(y)) {
      res.status(400).json({ message: "Query params a and b must be numbers" });
      return;
    }

    let result;
    switch (operation) {
      case "add":
        result = x + y;
        break;
      case "subtract":
        result = x - y;
        break;
      case "multiply":
        result = x * y;
        break;
      case "divide":
        result = x / y;
        break;
      default:
        result = "Invalid operation";
    }
    res.send(result.toString());
  };

  app.get("/lab5/calculator", calculator);
}
