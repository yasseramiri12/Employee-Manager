<?php

namespace App\Models;

use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class Employee extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'username',
        'phone',
        'position',
        'salary',
        'hire_date',
        'department',
        'status',
        'notes',
        'profile_picture',
        'address',
        'city',
        'password',
        'must_change_password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     */
    protected $hidden = [
        'password',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'salary' => 'decimal:2',
        'hire_date' => 'date',
        'must_change_password' => 'boolean',
    ];

    /**
     * Auto-generate username if not provided
     */
    protected static function booted()
    {
        static::creating(function ($employee) {
            if (empty($employee->username) && !empty($employee->name)) {
                $baseUsername = strtolower(preg_replace('/\s+/', '', $employee->name));
                $username = $baseUsername;
                $counter = 1;
                while (self::where('username', $username)->exists()) {
                    $username = $baseUsername . $counter;
                    $counter++;
                }
                $employee->username = $username;
            }
        });
    }

    public function dayOffRequests()
    {
        return $this->hasMany(DayOffRequest::class);
    }

    public function purchaseRequests()
    {
        return $this->hasMany(PurchaseRequest::class);
    }

    public function getProfilePictureAttribute($value)
    {
        if ($value) {
            return url($value);
        }
        return null;
    }
}
