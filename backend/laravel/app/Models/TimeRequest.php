<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TimeRequest extends Model
{
    protected $table = 'requests';

    protected $fillable = [
        'user_id',
        'target_date',
        'requested_clock_in',
        'requested_clock_out',
        'reason',
        'status',
    ];

    protected $casts = [
    'target_date' => 'date',
    'requested_clock_in' => 'string',
    'requested_clock_out' => 'string',
];


    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
