<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\DayOffRequest;
use App\Models\PurchaseRequest;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class RequestsSeeder extends Seeder
{
    public function run()
    {
        try {
            // Add day off requests
            if (Schema::hasTable('day_off_requests')) {
                // Prepare base data
                $dayOffData = [
                    'reason' => 'Summer Vacation',
                    'start_date' => '2025-07-10',
                    'end_date' => '2025-07-20',
                    'status' => 'pending',
                ];
                
                // Add type if column exists
                if (Schema::hasColumn('day_off_requests', 'type')) {
                    $dayOffData['type'] = 'vacation';
                }
                
                // Add user_id or employee_id depending on schema
                // Add user_id or employee_id depending on schema
                if (Schema::hasColumn('day_off_requests', 'user_id')) {
                    $dayOffData['user_id'] = 1;
                }
                if (Schema::hasColumn('day_off_requests', 'employee_id')) {
                    $dayOffData['employee_id'] = 1;
                }
                
                // Use direct DB insert to bypass model requirements
                DB::table('day_off_requests')->insert(array_merge($dayOffData, [
                    'created_at' => now(),
                    'updated_at' => now()
                ]));
                
                // Create another day off request
                $dayOffData['reason'] = 'Doctor Appointment';
                $dayOffData['start_date'] = '2025-06-25';
                $dayOffData['end_date'] = '2025-06-25';
                $dayOffData['status'] = 'approved';
                if (Schema::hasColumn('day_off_requests', 'type')) {
                    $dayOffData['type'] = 'medical';
                }
                
                DB::table('day_off_requests')->insert(array_merge($dayOffData, [
                    'created_at' => now(),
                    'updated_at' => now()
                ]));
                
                echo "✓ Day off requests inserted successfully\n";
            }
            
            // Add purchase requests
            if (Schema::hasTable('purchase_requests')) {
                // Prepare base data
                $purchaseData = [
                    'item_name' => 'Office Supplies',
                    'title' => 'Office Supplies',
                    'description' => 'Notebooks, pens, and folders for the team',
                    'amount' => 120.50,
                    'status' => 'pending',
                    'reason' => 'Required for office work',
                ];
                
                // Add user_id or employee_id depending on schema
                // Add user_id or employee_id depending on schema
                if (Schema::hasColumn('purchase_requests', 'user_id')) {
                    $purchaseData['user_id'] = 1;
                }
                if (Schema::hasColumn('purchase_requests', 'employee_id')) {
                    $purchaseData['employee_id'] = 1;
                }
                
                // Use direct DB insert to bypass model requirements
                DB::table('purchase_requests')->insert(array_merge($purchaseData, [
                    'created_at' => now(),
                    'updated_at' => now()
                ]));
                
                // Create another purchase request
                $purchaseData['item_name'] = 'Software License';
                $purchaseData['title'] = 'Software License';
                $purchaseData['description'] = 'Annual subscription for design software';
                $purchaseData['amount'] = 299.99;
                $purchaseData['status'] = 'approved';
                $purchaseData['reason'] = 'Needed for design team';
                
                DB::table('purchase_requests')->insert(array_merge($purchaseData, [
                    'created_at' => now(),
                    'updated_at' => now()
                ]));
                
                echo "✓ Purchase requests inserted successfully\n";
            }
            
        } catch (\Exception $e) {
            echo "Error in RequestsSeeder: " . $e->getMessage() . "\n";
            Log::error('Seeder error: ' . $e->getMessage());
            Log::error($e->getTraceAsString());
        }
    }
}