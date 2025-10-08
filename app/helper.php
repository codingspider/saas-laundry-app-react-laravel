<?php 

use Twilio\Rest\Client;

function sendWhatsappMessage($recipientNumber, $message)
{
    $sid = config('services.twilio.sid');
    $token = config('services.twilio.token');
    $from = config('services.twilio.from');

    try {
        $twilio = new Client($sid, $token);
        $res = $twilio->messages
        ->create("whatsapp:+".$recipientNumber,
            array(
            "from" => $from,
            "body" => $message
            )
        );

        return $res->sid;
    } catch (\Exception $e) {
        return "Error: " . $e->getMessage();
    }
}