require('dotenv').config();

const express = require('express');
const axios = require('axios');

const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Credentials live in .env (gitignored). Never hardcode the access token in this file.
const PRIVATE_APP_ACCESS = process.env.HUBSPOT_ACCESS_TOKEN;
const OBJECT_TYPE = process.env.HUBSPOT_OBJECT_TYPE; // e.g. 2-258321336 (Video Game Character)
const OBJECTS_URL = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;
const PROPERTIES = ['name', 'bio', 'franchise', 'role'];
const PAGE_TITLE = 'Video Game Characters | Integrating With HubSpot I Practicum';

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// ROUTE 1 - homepage: list every Video Game Character record
app.get('/', async (req, res) => {
    try {
        const resp = await axios.get(OBJECTS_URL, {
            headers,
            params: { properties: PROPERTIES.join(','), limit: 100 }
        });
        res.render('homepage', { title: PAGE_TITLE, data: resp.data.results });
    } catch (error) {
        console.error('Failed to load records:', error.response?.data ?? error.message);
        res.status(500).send('Unable to load custom object records. Please try again.');
    }
});

// ROUTE 2 - render the form that creates a new custom object record
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

// ROUTE 3 - create the record from the form data, then return to the homepage
app.post('/update-cobj', async (req, res) => {
    const properties = {};
    for (const property of PROPERTIES) {
        const value = (req.body[property] ?? '').toString().trim();
        if (value) {
            properties[property] = value;
        }
    }

    if (!properties.name) {
        return res.status(400).send('The Name field is required.');
    }

    try {
        await axios.post(OBJECTS_URL, { properties }, { headers });
        res.redirect('/');
    } catch (error) {
        console.error('Failed to create record:', error.response?.data ?? error.message);
        res.status(500).send('Unable to create the custom object record. Please try again.');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
