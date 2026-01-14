<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin User',
            'username' => 'admin',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'is_admin' => true,
            'must_change_password' => false,
        ]);

        \App\Models\Employee::create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'position' => 'Developer',
            'salary' => 60000,
            'hire_date' => now(),
            'status' => 'active',
            'password' => bcrypt('password'),
            'must_change_password' => false,
        ]);

        $this->call(RequestsSeeder::class);
    }
}
