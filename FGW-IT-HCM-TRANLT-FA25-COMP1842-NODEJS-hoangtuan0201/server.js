// Import module http có sẵn trong Node.js
const http = require('http');

// Tạo server
const server = http.createServer(function (req, res) {
  // Xử lý các request
  if (req.url === "/") {
    // Set response header
    res.writeHead(200, { "Content-Type": "text/html" });
    // Gửi nội dung phản hồi
    res.write("<html><body><p>This is Home Page.</p></body></html>");
    res.end();
  }
  else if (req.url === "/student") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("<html><body><p>This is Student Page.</p></body></html>");
    res.end();
  }
  else if (req.url === "/admin") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("<html><body><p>This is Admin Page.</p></body></html>");
    res.end();
  }
  else if (req.url === "/data") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "Hello JSON!" }));
    res.end();
  }
  else {
    res.end("Invalid Request!");
  }
});

// Chạy server trên cổng 8000
const PORT = 8000;
server.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
