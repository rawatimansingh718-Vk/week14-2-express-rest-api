# Exercise 4: Middleware Order

## Question
Why must `app.use(express.json())` come before routes that read `req.body`?

## Answer

Express executes middleware in the order it is registered.

`app.use(express.json())` must be placed before routes that need to read `req.body` because it parses incoming JSON request data.

If it is placed after the route, `req.body` may be undefined when the route executes.

## Example

### Correct order

```javascript
app.use(express.json());

app.post('/api/users', (req, res) => {
  res.json(req.body);
});
```

### Incorrect order

```javascript
app.post('/api/users', (req, res) => {
  res.json(req.body);
});

app.use(express.json());
```

## Conclusion

Always register `express.json()` before routes that need to access JSON data through `req.body`.
