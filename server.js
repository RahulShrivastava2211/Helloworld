const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});</content>
<parameter name="filePath">c:\Users\UK32348\OneDrive - NTT DATA Business Solutions AG\Desktop\Imp Documents\CAPM course\Helloworld\package.json