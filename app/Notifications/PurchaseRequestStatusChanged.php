<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\PurchaseRequest;

class PurchaseRequestStatusChanged extends Notification implements ShouldQueue
{
    use Queueable;

    protected $purchaseRequest;
    protected $status;

    /**
     * Create a new notification instance.
     */
    public function __construct(PurchaseRequest $purchaseRequest, $status)
    {
        $this->purchaseRequest = $purchaseRequest;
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
            ->subject("Purchase Request {$statusText}")
            ->greeting("Hello {$notifiable->name},")
            ->line("Your purchase request for {$this->purchaseRequest->item_name} ({$this->purchaseRequest->amount}$) has been {$this->status}.")
            ->line($this->status === 'approved' 
                ? "Your purchase has been approved and will be processed." 
                : "Unfortunately, your purchase request could not be approved at this time.")
            ->line("Reason for your request: {$this->purchaseRequest->reason}")
            ->line("If you have any questions, please contact the purchasing department.")
            ->salutation("Regards, The Management Team");
    }
}