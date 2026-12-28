import 'dotenv/config';
import app from './src/config/server.js';

const PORT = process.env.NODE_PORT || 3000

app.listen(PORT, () => {console.log('Server running on port ' + PORT)});