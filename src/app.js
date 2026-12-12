const express = require('express');
const Subscriber = require('./models/subscribers');

const app = express();

app.use(express.json());

app.get('/subscribers', async (req, res) => {
  try {
    const subscribers = await Subscriber.find();
    return res.status(200).json(subscribers);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

app.get('/subscribers/names', async (req, res) => {
  try {
    const subscribers = await Subscriber.find({}, { name: 1, subscribedChannel: 1, _id: 0 });
    return res.status(200).json(subscribers);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

app.get('/subscribers/:id', async (req, res) => {
  try {
    const subscriber = await Subscriber.findById(req.params.id);
    if (!subscriber) {
      return res.status(400).json({ message: 'Subscriber not found' });
    }
    return res.status(200).json(subscriber);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

module.exports = app;
