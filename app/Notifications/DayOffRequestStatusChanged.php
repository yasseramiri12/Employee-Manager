<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\DayOffRequest;

class DayOffRequestStatusChanged extends Notification implements ShouldQueue
{
    use Queueable;

    protected $dayOffRequest;
    protected $status;

    /**
     * Create a new notification instance.
     */
    public function __construct(DayOffRequest $dayOffRequest, $status)
    {
        $this->dayOffRequest = $dayOffRequest;
        $this->status = $status;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $statusText = $this->status === 'approved' ? 'Approved' : 'Rejected';
        $color = $this->status === 'approved' ? 'success' : 'error';
        
        return (new MailMessage)
            ->subject("Day Off Request {$statusText}")
            ->greeting("Hello {$notifiable->name},")
            ->line("Your day off request for the period {$this->dayOffRequest->start_date} to {$this->dayOffRequest->end_date} has been {$this->status}.")
            ->line($this->status === 'approved' 
                ? "You are approved to take {$this->dayOffRequest->days_count} days off." 
                : "Unfortunately, your request could not be approved at this time.")
            ->line("Reason for your request: {$this->dayOffRequest->reason}")
            ->line("If you have any questions, please contact HR.")
            ->salutation("Regards, The Management Team");
    }
}