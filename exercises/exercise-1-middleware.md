# Exercise 1: Express Middleware

## Question
What happens if you forget to call `next()` in middleware?

## Answer
If middleware does not call `next()` or send a response, the request hangs.

- Express stops moving through the middleware pipeline.
- The next route handler is not executed.
- The client waits until the request times out.

## Example

```javascript
app.use((req, res, next) => {
  console.log("Request received");
  // Missing next() — the request hangs!
});
```

## Correct Version

```javascript
app.use((req, res, next) => {
  console.log("Request received");
  next();
});
```

**Conclusion:** Middleware must call `next()` to continue to the next middleware or route, or send a response to finish the request.
