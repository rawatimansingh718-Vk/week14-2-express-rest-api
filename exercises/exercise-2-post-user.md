# Exercise 2: Create a User with POST

## Question
Write an Express POST route to create a user. Return 400 if name or email is missing; otherwise, return 201 with the new user.

## Answer

```javascript
const users = [];

app.post('/api/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: 'name and email are required'
    });
  }

  const newUser = {
    id: Date.now(),
    name,
    email
  };

  users.push(newUser);

  res.status(201).json(newUser);
});
```

## Explanation
1. `app.post()` creates a POST route.
2. `req.body` reads the submitted user information.
3. If name or email is missing, the server returns status 400.
4. `Date.now()` generates a unique-looking ID based on the current timestamp.
5. `users.push()` adds the new user to the array.
6. `res.status(201).json()` returns the created user.

**Important:** Add `app.use(express.json())` before this route so Express can read JSON request bodies.
