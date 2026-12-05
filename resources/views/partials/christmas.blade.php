{{--
 | CHRISTMAS DECORATIONS — snowfall only
 | Active: 1 December – 6 January
 | TO DISABLE: remove @include('partials.christmas') from login.blade.php
--}}
@php
    $xmasNow  = \Carbon\Carbon::now('Asia/Colombo');
    $showXmas = ($xmasNow->month === 12) || ($xmasNow->month === 1 && $xmasNow->day <= 6);
@endphp
@if ($showXmas)
    <link nonce="{{ $cspNonce }}" rel="stylesheet" href="{{ asset('css/christmas.css') }}?v={{ filemtime(public_path('css/christmas.css')) }}">
    <canvas id="xmas-snow" aria-hidden="true"></canvas>
    <script nonce="{{ $cspNonce }}" src="{{ asset('js/christmas.js') }}?v={{ filemtime(public_path('js/christmas.js')) }}"></script>
@endif
