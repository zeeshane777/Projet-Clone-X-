const app = require('./app');
const ENV = require('./config/env');

const PORT = ENV.PORT || 3000;
app.listen(PORT, () => console.log(`API on :${PORT}`));
