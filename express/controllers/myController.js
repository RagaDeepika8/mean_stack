exports.myMethod = (req, res) => {
    res.json({ message: "Login GET route accessed" });
  };
  
  exports.handleSubmit = (req, res) => {
    const { title, content } = req.body;
  
    if (!title || !content) {
      return res.status(400).json({
        status: "fail",
        message: "Both title and content are required."
      });
    }
  
    // Simulate saving data (e.g., to DB)
    res.status(201).json({
      status: "success",
      message: "Note submitted successfully",
      data: { title, content }
    });
  };
  