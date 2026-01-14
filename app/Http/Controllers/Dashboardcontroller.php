<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function summary()
    {
        // Counts for the cards
        $total    = DB::table('requests')->count();
        $pending  = DB::table('requests')->where('status', 'Pending')->count();
        $approved = DB::table('requests')->where('status', 'Approved')->count();
        $rejected = DB::table('requests')->where('status', 'Rejected')->count();

        $cards = [
            [
                'label' => 'Total Requests',
                'value' => $total,
                'bg' => 'primary',
                'description' => 'All time requests submitted',
                'change' => '+12%',
                'changeType' => 'positive',
            ],
            [
                'label' => 'Pending',
                'value' => $pending,
                'bg' => 'warning',
                'description' => 'Awaiting approval',
                'change' => '+3%',
                'changeType' => 'positive',
            ],
            [
                'label' => 'Approved',
                'value' => $approved,
                'bg' => 'success',
                'description' => 'Successfully approved',
                'change' => '+8%',
                'changeType' => 'positive',
            ],
            [
                'label' => 'Rejected',
                'value' => $rejected,
                'bg' => 'danger',
                'description' => 'Requests rejected',
                'change' => '-5%',
                'changeType' => 'negative',
            ],
        ];

        // Monthly chart, group by both MONTH and MONTHNAME for strict MySQL mode
        $chart = DB::table('requests')
            ->selectRaw('MONTH(created_at) as month_number, MONTHNAME(created_at) as month, COUNT(*) as requests, SUM(status = "Approved") as approved, SUM(status = "Rejected") as rejected')
            ->whereYear('created_at', now()->year)
            ->groupBy(DB::raw('MONTH(created_at)'), DB::raw('MONTHNAME(created_at)'))
            ->orderBy('month_number')
            ->get();

        // Pie chart
        $pie = [
            [ 'name' => 'Approved', 'value' => $approved, 'color' => '#198754' ],
            [ 'name' => 'Pending', 'value' => $pending, 'color' => '#ffc107' ],
            [ 'name' => 'Rejected', 'value' => $rejected, 'color' => '#dc3545' ],
        ];

        // Recent requests
        $recentRequests = DB::table('requests')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get()
            ->map(function($r) {
                return [
                    'id'     => $r->id,
                    'item'   => $r->item_name,
                    'type'   => $r->type,
                    'status' => $r->status,
                    'date'   => \Carbon\Carbon::parse($r->created_at)->toDateString(),
                    'amount' => $r->amount,
                ];
            })->values();

        // Return all data
        return response()->json([
            'cards'         => $cards,
            'chart'         => $chart,
            'pie'           => $pie,
            'recentRequests'=> $recentRequests,
        ]);
    }
}