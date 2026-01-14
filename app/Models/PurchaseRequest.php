<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PurchaseRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'employee_id',
        'title',
        'item_name',
        'description',
        'amount',
        'category',
        'priority',
        'needed_by',
        'reason',
        'status',
        'approved_at',
        'rejected_at'
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'needed_by' => 'date',
        'approved_at' => 'datetime',
        'rejected_at' => 'datetime',
    ];

    public function employee()
    {
        return $this->belongsTo(Employee::class);
    }
}