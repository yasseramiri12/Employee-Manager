{{-- filepath: resources/views/emails/temp_credentials.blade.php --}}
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Your Employee Account Credentials</title>
</head>
<body>
    <h2>Welcome, {{ $user->name }}!</h2>
    <p>Your employee account has been created. Here are your login credentials:</p>
    <ul>
        <li><strong>Username:</strong> {{ $user->username }}</li>
        <li><strong>Email:</strong> {{ $user->email }}</li>
        <li><strong>Temporary Password:</strong> {{ $password }}</li>
    </ul>
    <p>Please log in and change your password as soon as possible.</p>
</body>
</html>