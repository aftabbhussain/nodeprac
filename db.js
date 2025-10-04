const mongoose = require('mongoose');
const mongoURL = 'mongodb://127.0.0.1:27017/hotel';

mongoose.connect(mongoURL, {
    useNewUrlParser : true,
    useUnifiedTopology : true
});

const db = mongoose.connection;

db.on('connected', () => {
    console.log('Mongodb connected');
});
db.on('disconnected', () => {
    console.log('Mongodb disconnected');
});
db.on('error', () => {
    console.log('Mongodb Error');
});

module.exports = {
    db
};