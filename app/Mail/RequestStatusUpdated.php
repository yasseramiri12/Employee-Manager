<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RequestStatusUpdated extends Mailable
{
    use Queueable, SerializesModels;

    public $requestType;
    public $status;
    public $employeeName;
    public $details;

    /**
     * Create a new message instance.
     */
    public function __construct($requestType, $status, $employeeName, $details)
    {
        $this->requestType = $requestType;
        $this->status = $status;
        $this->employeeName = $employeeName;
        $this->details = $details;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $subject = $this->requestType === 'day_off' 
            ? 'Day Off Request ' . ucfirst($this->status)
            : 'Purchase Request ' . ucfirst($this->status);
            
        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.request-status-updated',
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}