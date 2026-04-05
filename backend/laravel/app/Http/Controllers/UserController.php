<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{

    public function me()
    {
        $user = auth()->user();

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'department' => $user->department,
        ]);
    }

    public function update(Request $request)
{
    $user = auth()->user();

    $user->update($request->only([
        'name',
        'department',
    ]));

    return response()->json([
        'id' => $user->id,
        'name' => $user->name,
        'email' => $user->email,
        'department' => $user->department,
    ]);
}
}
