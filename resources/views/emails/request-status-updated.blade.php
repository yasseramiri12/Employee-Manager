<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
        }
        .header {
            padding: 20px;
            color: white;
            text-align: center;
        }
        .content {
            padding: 20px;
            border: 1px solid #ddd;
        }
        .footer {
            text-align: center;
            margin-top: 20px;
            color: #777;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="header" style="background-color: {{ $status === 'approved' ? '#28a745' : '#dc3545' }};">
        <h2>
            {{ $requestType === 'day_off' ? 'Day Off Request' : 'Purchase Request' }}
            {{ ucfirst($status) }}
        </h2>
    </div>
    
    <div class="content">
        <p>Hello {{ $employeeName }},</p>
        
        @if($requestType === 'day_off')
            <p>
                Your request for time off from {{ $details['start_date'] }} to {{ $details['end_date'] }}
                ({{ $details['days_count'] }} days) has been <strong>{{ $status }}</strong>.
            </p>
            @if($status === 'approved')
                <p>Your time off has been approved and recorded in the system. Enjoy your time off!</p>
            @else
                <p>Unfortunately, your time off request could not be approved at this time.</p>
            @endif
            <p><strong>Reason provided:</strong> {{ $details['reason'] }}</p>
        @else
            <p>
                Your purchase request for "{{ $details['item_name'] }}" (${{ $details['amount'] }})
                has been <strong>{{ $status }}</strong>.
            </p>
            @if($status === 'approved')
                <p>Your purchase has been approved and will be processed by the purchasing department.</p>
            @else
                <p>Unfortunately, your purchase request could not be approved at this time.</p>
            @endif
            <p><strong>Reason provided:</strong> {{ $details['reason'] }}</p>
        @endif
        
        <p>If you have any questions, please contact the HR or Purchasing department.</p>
        
        <p>
            Thank you,<br>
            The Management Team
        </p>
    </div>
    
    <div class="footer">
        <p>
            This is an automated email, please do not reply. Sent on {{ date('Y-m-d H:i:s') }}
        </p>
    </div>
</body>
</html>