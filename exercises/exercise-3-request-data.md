# Exercise 3: Request Parameters, Query, and Body

## Question
Explain the difference between `req.params`, `req.query`, and `req.body`.

## Answer

### 1. req.params
- Gets values from the URL path.
- Example: `/users/42`
- `req.params.id` returns `"42"`.

### 2. req.query
- Gets values from the URL query string.
- Example: `/users?page=2`
- `req.query.page` returns `"2"`.

### 3. req.body
- Gets data sent in the HTTP request body.
- Usually used with POST and PUT requests.
- JSON body data can be accessed using `req.body`.
- Express needs `app.use(express.json())` to parse JSON.

## Conclusion
- `req.params` = URL path values.
- `req.query` = URL query values.
- `req.body` = Request body data.
