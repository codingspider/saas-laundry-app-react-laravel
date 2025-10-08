@extends('emails.layout')

@section('title', 'Welcome to ' . config('app.name'))

@section('content')
<p>Dear <strong>{{ $data['owner']->first_name }} {{ $data['owner']->last_name }}</strong>,</p>

<p>We are excited to inform you that your account has been successfully created in our system.</p>

<p>You can log in using the following credentials:</p>

<ul class="credentials">
    <li><strong>Email:</strong> {{ $data['owner']->email }}</li>
    <li><strong>Password:</strong> {{ $data['password'] }}</li>
</ul>

<p>To access your account, click the button below:</p>

<a href="{{ $data['loginUrl'] }}" class="email-button">Login Now</a>

<p>If the button doesn't work, you can copy and paste the following URL into your browser:</p>
<p style="word-break: break-all;">{{ $data['loginUrl'] }}</p>

<p>Thank you for joining {{ config('app.name') }}!</p>
@endsection
