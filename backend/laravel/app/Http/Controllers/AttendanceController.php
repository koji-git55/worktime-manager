<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\BreakTime;
use Illuminate\Http\Request;

class AttendanceController extends Controller
{

    public function today()
    {
        $userId = auth()->id();

        $attendance = Attendance::with('breaks')
            ->where('user_id', $userId)
            ->whereDate('work_date', now()->toDateString())
            ->first();

        if (!$attendance) {
            return response()->json([
                'id' => null,
                'date' => now()->toDateString(),
                'startTime' => null,
                'endTime' => null,
                'breakTimeTotal' => 0,
                'status' => 'idle',
                'breaks' => []
            ]);
        }

        return response()->json($this->transform($attendance));
    }

    public function punch(Request $request)
    {
        $userId = auth()->id();
        $type = $request->input('type');

        $attendance = Attendance::firstOrCreate(
            [
                'user_id' => $userId,
                'work_date' => now()->toDateString()
            ]
        );

        switch ($type) {

            case 'clock_in':
                if (!$attendance->clock_in) {
                    $attendance->clock_in = now();
                }
                break;

            case 'clock_out':
                if (!$attendance->clock_out) {
                    $attendance->clock_out = now();
                }
                break;

            case 'break_start':
                BreakTime::create([
                    'attendance_id' => $attendance->id,
                    'start_time' => now()
                ]);
                break;

            case 'break_end':
                $break = BreakTime::where('attendance_id', $attendance->id)
                    ->whereNull('end_time')
                    ->latest()
                    ->first();

                if ($break) {
                    $break->end_time = now();
                    $break->save();
                }
                break;
        }

        $attendance->save();

        return response()->json($this->transform(
            Attendance::with('breaks')->find($attendance->id)
        ));
    }

    public function monthly(Request $request)
    {
        $userId = auth()->id();
        $month = $request->query('month', now()->format('Y-m'));

        $records = Attendance::with('breaks')
            ->where('user_id', $userId)
            ->where('work_date', 'like', "$month%")
            ->orderBy('work_date')
            ->get();

        return response()->json(
            $records->map(fn ($attendance) => $this->transform($attendance))->values()
        );
    }

    private function transform(Attendance $attendance): array
    {
        $breakTotal = $attendance->breaks
            ->whereNotNull('end_time')
            ->sum(fn ($b) => $b->start_time->diffInMinutes($b->end_time));

        $onBreak = $attendance->breaks
            ->whereNull('end_time')
            ->isNotEmpty();

        if (!$attendance->clock_in) {
            $status = 'idle';
        } elseif ($attendance->clock_out) {
            $status = 'finished';
        } elseif ($onBreak) {
            $status = 'break';
        } else {
            $status = 'working';
        }

        return [
            'id' => $attendance->id,
            'date' => $attendance->work_date,
            'startTime' => $attendance->clock_in?->toISOString(),
            'endTime' => $attendance->clock_out?->toISOString(),
            'breakTimeTotal' => $breakTotal,
            'status' => $status,
            'breaks' => $attendance->breaks->map(function ($b) {
                return [
                    'start' => $b->start_time?->toISOString(),
                    'end' => $b->end_time?->toISOString()
                ];
            })->values()
        ];
    }
}
