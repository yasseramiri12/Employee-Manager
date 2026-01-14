<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Password Reset - Employee Manager</title>
</head>
<body>
    <h2>Password Reset Request</h2>
    <p>Hello, {{ $user->name }}!</p>
    <p>We received a request to reset your password. Here is your temporary password:</p>
    <ul>
        <li><strong>Username:</strong> {{ $user->username }}</li>
        <li><strong>Email:</strong> {{ $user->email }}</li>
        <li><strong>Temporary Password:</strong> {{ $password }}</li>
    </ul>
    <p><strong>Important:</strong> Please log in and change your password immediately for security reasons.</p>
    <p>If you did not request this password reset, please contact your administrator immediately.</p>
</body>
</html>
