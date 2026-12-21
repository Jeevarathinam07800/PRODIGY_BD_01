
const express = require('express');
const { randomUUID } = require('crypto');

const app = express();

app.use(express.json());

// Temporary in-memory storage
const users = new Map();

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// CREATE USER - POST
app.post('/users', (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || age === undefined) {
        return res.status(400).json({
            message: 'Name, email and age are required'
        });
    }

    if (!isValidEmail(email)) {
        return res.status(400).json({
            message: 'Invalid email address'
        });
    }

    if (!Number.isInteger(age) || age < 1) {
        return res.status(400).json({
            message: 'Age must be a positive integer'
        });
    }

    const emailExists = [...users.values()]
        .some(user => user.email === email);

    if (emailExists) {
        return res.status(409).json({
            message: 'Email already exists'
        });
    }

    const user = {
        id: randomUUID(),
        name,
        email,
        age
    };

    users.set(user.id, user);

    res.status(201).json({
        message: 'User created successfully',
        user
    });
});

// READ ALL USERS - GET
app.get('/users', (req, res) => {
    res.status(200).json([...users.values()]);
});

// READ SINGLE USER - GET
app.get('/users/:id', (req, res) => {
    const user = users.get(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.status(200).json(user);
});

// UPDATE USER - PUT
app.put('/users/:id', (req, res) => {
    const user = users.get(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    const { name, email, age } = req.body;

    const updatedUser = {
        ...user,
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
        ...(age !== undefined && { age })
    };

    if (
        !updatedUser.name ||
        !updatedUser.email ||
        !isValidEmail(updatedUser.email) ||
        !Number.isInteger(updatedUser.age) ||
        updatedUser.age < 1
    ) {
        return res.status(400).json({
            message: 'Invalid user details'
        });
    }

    const emailExists = [...users.values()]
        .some(u => u.email === updatedUser.email && u.id !== user.id);

    if (emailExists) {
        return res.status(409).json({
            message: 'Email already exists'
        });
    }

    users.set(user.id, updatedUser);

    res.status(200).json({
        message: 'User updated successfully',
        user: updatedUser
    });
});

// DELETE USER - DELETE
app.delete('/users/:id', (req, res) => {
    const user = users.get(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    users.delete(req.params.id);

    res.status(200).json({
        message: 'User deleted successfully'
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
