<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Contracts\Queue\ShouldQueue;

class OwnerCreateMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public $data;
    
    /**
     * Create a new message instance.
     */
    public function __construct($data)
    {
        $this->data = $data;
    }

    /**
     * Get the message envelope.
     */
    public function build()
    {
        $data = $this->data;
        return $this->subject('Owner Create')
                    ->view('emails.owner_create_mail')
                    ->with(['data' => $data]);
    }
}
