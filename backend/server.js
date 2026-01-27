//nanosofttester_db_user
//mdp : RH9iEWgzNv8KkLrW
//mongodb+srv://nanosofttester_db_user:RH9iEWgzNv8KkLrW@stage.5gwlqwi.mongodb.net/?appName=stage

const express = require('express');
const cors = require('cors');

cors.use({
    origin: '*'
});

const app = express();

app.listen(3636, () => {
  console.log('Server is running on port 5000');
});
