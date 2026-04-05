<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\TimeRequest;

class TimeRequestController extends Controller
{
    public function index()
    {
        $userId = auth()->id();

        $requests = TimeRequest::where('user_id', $userId)
            ->orderByDesc('created_at')
            ->get();

        return response()->json(
            $requests->map(fn ($r) => $this->transform($r))->values()
        );
    }

    public function store(Request $request)
    {
        $userId = auth()->id();

        $data = $request->only([
            'target_date',
            'requested_clock_in',
            'requested_clock_out',
            'reason'
        ]);

        $data['user_id'] = $userId;
        $data['status'] = 'pending';

        $timeRequest = TimeRequest::create($data);

        return response()->json($this->transform($timeRequest));
    }

    public function update(Request $request, $id)
    {
        $userId = auth()->id();

        $timeRequest = TimeRequest::where('user_id', $userId)
            ->findOrFail($id);

        $timeRequest->update($request->only([
            'target_date',
            'requested_clock_in',
            'requested_clock_out',
            'reason'
        ]));

        return response()->json($this->transform($timeRequest));
    }

    public function destroy($id)
    {
        $userId = auth()->id();

        $timeRequest = TimeRequest::where('user_id', $userId)
            ->findOrFail($id);

        $timeRequest->delete();

        return response()->json([
            'message' => 'Deleted'
        ]);
    }

    private function transform(TimeRequest $r): array
    {
        return [
            'id' => $r->id,
            'createdAt' => $r->created_at?->toISOString(),
            'date' => $r->target_date,
            'type' => 'correction',
            'details' => [
                'startTime' => $r->requested_clock_in,
                'endTime' => $r->requested_clock_out,
                'reason' => $r->reason
            ],
            'status' => $r->status
        ];
    }
}
