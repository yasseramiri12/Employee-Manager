<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Password Reset</title>
</head>
<body>
    <p>Hello {{ $user->username }},</p>
    <p>Your new password is: <strong>{{ $password }}</strong></p>
    <p>Please log in and change it as soon as possible.</p>
</body>
</html>
